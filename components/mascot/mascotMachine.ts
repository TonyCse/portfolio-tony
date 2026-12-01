/* Mascotte : logique pure (états, déplacement, activités, murs, glisser-lâcher, chute). Aucune dépendance au DOM. */
import sprite from "@/data/mascot-sprite.json";

export type Pos = { x: number; y: number };

type Frame = { col: number; row: number; anchor: [number, number] };
const FRAMES = sprite.frames as unknown as Record<string, Frame>;
const ANIMATIONS = sprite.animations as Record<string, string[]>;

export const CELL = 64;
export const SPRITE_SHEET = { width: 512, height: 320 };
export const SPRITE_SRC = "/mascots/mascot-sprite@2x.png";

const SPEED = 150; // px/s (spec : 240, ralenti à la demande)
const REACH = 40; // distance à laquelle on considère être arrivé
const FRAME_SECONDS = 0.12; // rythme saccadé, comme oneko
const OFFSET = { x: 20, y: 28 }; // la mascotte vise un point sous et à droite du curseur
const ALERT_SECONDS = 0.4;
const STILL_BEFORE_ALERT = 1.5;
const WALL_SECONDS = 1.5; // temps de poussée contre un bord
const WALL_COOLDOWN = 2; // après une poussée, pas de nouvelle poussée tout de suite
const EDGE = 16; // marge du clamp de position
const GRAVITY = 2600; // px/s²
const MAX_THROW = 1500; // px/s
const FLOOR_MARGIN = 6; // le sol est le bas de l'écran moins 6 px
const FALL_CENTER_OFFSET = 30; // le centre de la mascotte en chute est 30 px au-dessus des pieds
const LAND_SECONDS = 0.28;
const DIZZY_SECONDS = 1.2;
const LONG_FALL = 120; // au-delà, elle est sonnée

/* Secteurs de 45° : index 0 = E, puis sens horaire à l'écran (y vers le bas). */
const SECTORS = ["E", "SE", "S", "SW", "W", "NW", "N", "NE"] as const;

export function directionFor(dx: number, dy: number): string {
  const deg = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
  return SECTORS[Math.round(deg / 45) % 8];
}

/* ---- Activités (busy) ---- */

type Step = { frames: string[]; frameSeconds?: number; seconds: number };
type Busy = { steps: Step[]; index: number; elapsed: number };
type Activity = "coffee" | "laptop" | "glasses" | "tired";

function activitySteps(kind: Activity): Step[] {
  switch (kind) {
    case "coffee":
      return [0, 1, 2].flatMap(() => [
        { frames: ["coffee1"], seconds: 0.6 },
        { frames: ["coffee2"], seconds: 1.2 },
      ]);
    case "laptop":
      return [{ frames: ["laptop1", "laptop2"], frameSeconds: FRAME_SECONDS, seconds: 4 + Math.random() * 2 }];
    case "glasses":
      return [
        { frames: ["glasses1"], seconds: 0.3 },
        { frames: ["glasses2"], seconds: 0.3 },
        { frames: ["glasses3"], seconds: 0.6 },
      ];
    case "tired":
      return [{ frames: ["tired"], seconds: 0.9 }, ...activitySteps("coffee")];
  }
}

const ACTIVITIES: Activity[] = ["coffee", "laptop", "glasses", "tired"];

function pickActivity(last: Activity | null): Activity {
  const choices = ACTIVITIES.filter((a) => a !== last);
  return choices[Math.floor(Math.random() * choices.length)];
}

function nextBusyDelay(): number {
  return 0.8 + Math.random() * 0.5; // pause de 0,8 à 1,3 s à l'arrêt avant une activité de repos
}

export type Mode = "idle" | "follow" | "alert" | "busy" | "wall" | "grab" | "fall" | "land" | "dizzy";

export type Machine = {
  mode: Mode;
  pos: Pos;
  anim: string;
  t: number;
  still: number;
  idleFor: number;
  nextBusyAt: number;
  alertLeft: number;
  lastActivity: Activity | null;
  busy: Busy | null;
  wallEdge: string | null;
  wallLeft: number;
  cooldown: number;
  /** Chute : vitesse et temps de l'état courant (land, dizzy). */
  vel: Pos;
  stateLeft: number;
  /** Chute : hauteur de départ, pour savoir si elle est sonnée. */
  fallFrom: number;
  /** Glisser : secoué (vitesse horizontale forte) : image grab2. */
  shaking: boolean;
};

export function createMachine(w: number, h: number): Machine {
  return {
    mode: "idle",
    pos: { x: 80, y: h - FLOOR_MARGIN },
    anim: "idle",
    t: 0,
    still: 0,
    idleFor: 0,
    nextBusyAt: nextBusyDelay(),
    alertLeft: 0,
    lastActivity: null,
    busy: null,
    wallEdge: null,
    wallLeft: 0,
    cooldown: 0,
    vel: { x: 0, y: 0 },
    stateLeft: 0,
    fallFrom: 0,
    shaking: false,
  };
}

/* ---- Glisser-lâcher (appelé depuis les évènements du pointeur) ---- */

/** Début du glisser : la main (ancrage grab) se pose sur le pointeur. */
export function startGrab(m: Machine, p: Pos): Machine {
  return { ...m, mode: "grab", pos: p, anim: "grab", busy: null, shaking: false };
}

/** Pendant le glisser : la main suit le pointeur ; l'image change si la mascotte est secouée. */
export function dragTo(m: Machine, p: Pos, dt: number): Machine {
  const vx = dt > 0 ? (p.x - m.pos.x) / dt : 0;
  return { ...m, pos: p, shaking: Math.abs(vx) > 900 };
}

/** Lâcher : si le pointeur a à peine bougé, c'est un clic (alerte). Sinon elle tombe avec la vitesse du pointeur. */
export function release(m: Machine, v: Pos, movedPx: number, w: number, h: number): Machine {
  if (movedPx < 4) {
    return { ...m, mode: "alert", alertLeft: ALERT_SECONDS, anim: "alert", pos: { x: m.pos.x, y: Math.min(m.pos.y, h - FLOOR_MARGIN) } };
  }
  const speed = Math.hypot(v.x, v.y);
  const scale = speed > MAX_THROW ? MAX_THROW / speed : 1;
  return {
    ...m,
    mode: "fall",
    anim: "fall",
    vel: { x: v.x * scale, y: v.y * scale },
    fallFrom: m.pos.y,
    shaking: false,
  };
}

/* ---- Chute, atterrissage, sonnée ---- */

function physics(m: Machine, dt: number, w: number, h: number): Machine {
  const floorCenter = h - FLOOR_MARGIN - FALL_CENTER_OFFSET;
  const floorFeet = h - FLOOR_MARGIN;

  if (m.mode === "fall") {
    const vy = m.vel.y + GRAVITY * dt;
    let x = m.pos.x + m.vel.x * dt;
    const y = m.pos.y + vy * dt;
    let vx = m.vel.x * (1 - 0.6 * dt); // frottement de l'air léger
    if (x < EDGE) {
      x = EDGE;
      vx = -vx * 0.6;
    } else if (x > w - EDGE) {
      x = w - EDGE;
      vx = -vx * 0.6;
    }
    if (y >= floorCenter) {
      const fell = floorCenter - m.fallFrom;
      if (fell > LONG_FALL) {
        return { ...m, mode: "land", pos: { x, y: floorFeet }, vel: { x: 0, y: 0 }, anim: "land", stateLeft: LAND_SECONDS };
      }
      return { ...m, mode: "idle", pos: { x, y: floorFeet }, vel: { x: 0, y: 0 }, anim: "idle", idleFor: 0 };
    }
    return { ...m, pos: { x, y }, vel: { x: vx, y: vy }, anim: "fall" };
  }

  if (m.mode === "land") {
    const left = m.stateLeft - dt;
    if (left > 0) return { ...m, stateLeft: left, anim: "land" };
    return { ...m, mode: "dizzy", stateLeft: DIZZY_SECONDS, anim: "dizzy" };
  }

  // dizzy
  const left = m.stateLeft - dt;
  if (left > 0) return { ...m, stateLeft: left, anim: "dizzy" };
  return { ...m, mode: "idle", anim: "idle", idleFor: 0, nextBusyAt: nextBusyDelay() + 2, cooldown: WALL_COOLDOWN };
}

/* ---- Murs ---- */

function blockedEdge(pos: Pos, tx: number, ty: number, w: number, h: number): string | null {
  if (tx < EDGE && pos.x <= EDGE + REACH) return "W";
  if (tx > w - EDGE && pos.x >= w - EDGE - REACH) return "E";
  if (ty < EDGE && pos.y <= EDGE + REACH) return "N";
  if (ty > h - EDGE && pos.y >= h - EDGE - REACH) return "S";
  return null;
}

function slideToEdge(pos: Pos, edge: string, w: number, h: number, step: number): Pos {
  switch (edge) {
    case "W": return { x: Math.max(EDGE, pos.x - step), y: pos.y };
    case "E": return { x: Math.min(w - EDGE, pos.x + step), y: pos.y };
    case "N": return { x: pos.x, y: Math.max(EDGE, pos.y - step) };
    default: return { x: pos.x, y: Math.min(h - EDGE, pos.y + step) };
  }
}

/**
 * Avance la machine d'un pas de temps (dt en secondes).
 * mouse : position du curseur, ou null tant qu'il n'a pas bougé. moved : vrai si le curseur a bougé pendant ce pas.
 */
export function update(m: Machine, dt: number, mouse: Pos | null, moved: boolean, w: number, h: number): Machine {
  const t = m.t + dt;
  const still = moved ? 0 : m.still + dt;
  const cooldown = Math.max(0, m.cooldown - dt);

  if (m.mode === "grab") return { ...m, t, still, cooldown };
  if (m.mode === "fall" || m.mode === "land" || m.mode === "dizzy") {
    return { ...physics({ ...m, t, still, cooldown }, dt, w, h), t };
  }

  if (!mouse) return { ...m, t, still, cooldown };

  const tx = mouse.x + OFFSET.x;
  const ty = mouse.y + OFFSET.y;
  const dx = tx - m.pos.x;
  const dy = ty - m.pos.y;
  const dist = Math.hypot(dx, dy);

  if (moved && (m.still >= STILL_BEFORE_ALERT || m.mode === "busy")) {
    return { ...m, t, still, cooldown, mode: "alert", alertLeft: ALERT_SECONDS, busy: null, anim: "alert" };
  }

  if (m.mode === "alert") {
    const left = m.alertLeft - dt;
    if (left > 0) return { ...m, t, still, cooldown, alertLeft: left, anim: "alert" };
    if (dist < REACH) return { ...m, t, still, cooldown, mode: "idle", alertLeft: 0, anim: "idle", idleFor: 0 };
    return { ...m, t, still, cooldown, mode: "follow", alertLeft: 0, anim: directionFor(dx, dy) };
  }

  if (m.mode === "wall" && m.wallEdge) {
    const outside = blockedEdge(m.pos, tx, ty, w, h) !== null;
    const left = m.wallLeft - dt;
    if (!outside || left <= 0) {
      return { ...m, t, still, cooldown: WALL_COOLDOWN, mode: "idle", anim: "idle", wallEdge: null, wallLeft: 0, idleFor: 0 };
    }
    return { ...m, t, still, cooldown, pos: slideToEdge(m.pos, m.wallEdge, w, h, SPEED * dt), wallLeft: left, anim: `wall${m.wallEdge}` };
  }

  if ((m.mode === "idle" || m.mode === "follow") && cooldown <= 0) {
    const wallNow = blockedEdge(m.pos, tx, ty, w, h);
    if (wallNow) {
      return { ...m, t, still, cooldown, mode: "wall", wallEdge: wallNow, wallLeft: WALL_SECONDS, anim: `wall${wallNow}`, idleFor: 0 };
    }
  }

  if (m.mode === "busy" && m.busy) {
    const busy = { ...m.busy, elapsed: m.busy.elapsed + dt };
    const step = busy.steps[busy.index];
    if (busy.elapsed >= step.seconds) {
      busy.elapsed -= step.seconds;
      busy.index += 1;
    }
    if (busy.index >= busy.steps.length) {
      return { ...m, t, still, cooldown, mode: "idle", busy: null, anim: "idle", idleFor: 0, nextBusyAt: nextBusyDelay() + 2 };
    }
    return { ...m, t, still, cooldown, busy, anim: "busy" };
  }

  if (m.mode === "idle") {
    if (dist >= REACH) {
      if (cooldown <= 0) return { ...m, t, still, cooldown, mode: "follow", anim: directionFor(dx, dy), idleFor: 0 };
      return { ...m, t, still, cooldown, anim: "idle" };
    }
    const idleFor = m.idleFor + dt;
    if (idleFor >= m.nextBusyAt) {
      const kind = pickActivity(m.lastActivity);
      return {
        ...m,
        t,
        still,
        cooldown,
        mode: "busy",
        anim: "busy",
        idleFor: 0,
        lastActivity: kind,
        busy: { steps: activitySteps(kind), index: 0, elapsed: 0 },
      };
    }
    return { ...m, t, still, cooldown, idleFor, anim: "idle" };
  }

  // follow
  if (dist < REACH) return { ...m, t, still, cooldown, mode: "idle", anim: "idle", idleFor: 0 };

  const step = Math.min(SPEED * dt, dist);
  const nx = m.pos.x + (dx / dist) * step;
  const ny = m.pos.y + (dy / dist) * step;
  return {
    ...m,
    t,
    still,
    cooldown,
    pos: {
      x: Math.min(Math.max(EDGE, nx), w - EDGE),
      y: Math.min(Math.max(EDGE, ny), h - EDGE),
    },
    anim: directionFor(dx, dy),
  };
}

/** Vrai quand la mascotte est arrivée sur le point visé (en mode balade, le point remplace le curseur). */
export function arrived(m: Machine, p: Pos): boolean {
  return Math.hypot(p.x + OFFSET.x - m.pos.x, p.y + OFFSET.y - m.pos.y) < REACH;
}

/** Nom de l'image à afficher pour l'état courant. */
export function frameName(m: Machine): string {
  if (m.mode === "grab") return m.shaking ? "grab2" : "grab1";
  if (m.mode === "fall") return ANIMATIONS.fall[Math.floor(m.t / FRAME_SECONDS) % 2];
  if (m.busy) {
    const step = m.busy.steps[m.busy.index];
    if (step) {
      const per = step.frameSeconds ?? Infinity;
      const i = Number.isFinite(per) ? Math.floor(m.busy.elapsed / per) % step.frames.length : 0;
      return step.frames[i];
    }
  }
  const frames = ANIMATIONS[m.anim] ?? ANIMATIONS.idle;
  const index = Math.floor(m.t / FRAME_SECONDS) % frames.length;
  return frames[index];
}

export function frameOf(name: string): Frame {
  return FRAMES[name];
}
