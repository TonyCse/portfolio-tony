/* Moteur « redessiner » : détection des calques, masquage, et équipe d'outils. TypeScript pur, sans dépendance. */
import type { FrameHandle, FrameStyle, Frames } from "./frames";
import { createToolElement, toolFor, type ToolDef } from "./tools";

export type Layer = {
  el: HTMLElement | SVGElement;
  /** Coordonnées du document (pas de la fenêtre). */
  rect: { top: number; left: number; width: number; height: number };
  depth: number;
  index: number;
};

const LEAF_TAGS = new Set(["H1", "H2", "H3", "H4", "H5", "H6", "P", "LI", "IMG", "SVG"]);
const CONTROL_TAGS = new Set(["BUTTON", "A"]);

function isVisible(el: Element, cs: CSSStyleDeclaration, rect: DOMRect): boolean {
  if (rect.width <= 0 || rect.height <= 0) return false;
  if (cs.display === "none" || cs.visibility === "hidden") return false;
  if (parseFloat(cs.opacity) === 0) return false;
  return el.isConnected;
}

/** Vrai si un élément, ou un de ses ancêtres jusqu'à la racine, est fixe ou collant. */
function isFixedOrSticky(el: Element, root: Element): boolean {
  for (let node: Element | null = el; node && node !== root; node = node.parentElement) {
    const p = getComputedStyle(node).position;
    if (p === "fixed" || p === "sticky") return true;
  }
  return false;
}

/** Un conteneur a un rendu propre : bordure, fond non transparent, image de fond ou ombre. */
function hasOwnRender(cs: CSSStyleDeclaration): boolean {
  const borders =
    parseFloat(cs.borderTopWidth) + parseFloat(cs.borderRightWidth) +
    parseFloat(cs.borderBottomWidth) + parseFloat(cs.borderLeftWidth);
  const bg = cs.backgroundColor;
  const hasBg = bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)";
  const hasImage = cs.backgroundImage !== "none";
  const hasShadow = cs.boxShadow !== "none";
  return borders > 0 || hasBg || hasImage || hasShadow;
}

/**
 * Parcourt la racine en préordre et renvoie les calques : feuilles visuelles,
 * contrôles, conteneurs au rendu propre, plus les éléments marqués data-layer.
 * Les sous-arbres data-layer-skip sont exclus. Un bouton ou un lien est un calque entier.
 * Un data-layer est un calque feuille (ses enfants ne sont pas comptés).
 */
export function detectLayers(root: Element): Layer[] {
  const layers: Layer[] = [];
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;

  const visit = (el: Element, depth: number, inControl: boolean) => {
    if (el.hasAttribute("data-layer-skip")) return;

    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const tag = el.tagName;

    const forced = el.hasAttribute("data-layer");
    const isSvgChild = el.parentElement?.closest("svg") != null && tag !== "svg";
    const candidate =
      !inControl &&
      !isSvgChild &&
      (forced ||
        LEAF_TAGS.has(tag) ||
        CONTROL_TAGS.has(tag) ||
        el.getAttribute("role") === "img" ||
        (el !== root && hasOwnRender(cs)));

    let pushed = false;
    if (candidate && isVisible(el, cs, rect) && !isFixedOrSticky(el, root)) {
      layers.push({
        el: el as HTMLElement | SVGElement,
        rect: {
          top: rect.top + scrollY,
          left: rect.left + scrollX,
          width: rect.width,
          height: rect.height,
        },
        depth,
        index: layers.length + 1,
      });
      pushed = true;
    }

    if (forced && pushed) return;

    const childInControl = inControl || CONTROL_TAGS.has(tag);
    for (const child of Array.from(el.children)) visit(child, depth + 1, childInControl);
  };

  for (const child of Array.from(root.children)) visit(child, 0, false);
  return layers;
}

/* ---- Masquer ---- */

/** Masque tous les calques : ils gardent leur place dans la mise en page. */
export function hideLayers(layers: Layer[]) {
  for (const layer of layers) layer.el.classList.add("rd-hidden");
}

/* ---- Équipe d'outils (§ 5) ---- */

const EASE = "cubic-bezier(.4,0,.2,1)";
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Position d'un outil, en coordonnées du document. */
type Crew = {
  def: ToolDef;
  el: HTMLElement;
  at: { x: number; y: number };
};

/** Déplace un outil vers un point du document, avec une courbe légère. */
async function moveTo(crew: Crew, x: number, y: number, duration: number) {
  const from = `translate(${crew.at.x}px, ${crew.at.y}px)`;
  const mx = (crew.at.x + x) / 2 + (Math.random() - 0.5) * 40;
  const my = (crew.at.y + y) / 2 + (Math.random() - 0.5) * 40;
  const anim = crew.el.animate(
    [
      { transform: from },
      { transform: `translate(${mx}px, ${my}px)`, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px)` },
    ],
    { duration, easing: EASE, fill: "forwards" },
  );
  await anim.finished.catch(() => undefined);
  crew.at = { x, y };
  crew.el.style.transform = `translate(${x}px, ${y}px)`;
  anim.cancel();
}

export type CrewOptions = {
  speed: number;
  /** Nombre maximum d'outils : 12 sur ordinateur, 5 sur mobile. */
  maxTools: number;
  host: HTMLElement;
  frames: Frames;
  /** Calques restants après révélation, pour l'arrivée et la révélation (réglé par l'appelant). */
  isStopped: () => boolean;
};

/**
 * Révèle les calques avec une équipe d'outils qui se répartissent la page.
 * Un outil prend, parmi les 6 premiers calques restants de la file, celui qui est le plus proche de sa position.
 */
export async function runCrew(layers: Layer[], opts: CrewOptions): Promise<void> {
  const pending = layers.slice();
  const arrivalMs = 1200 / opts.speed;
  const count = Math.min(opts.maxTools, Math.max(1, layers.length));

  const takeNearest = (from: { x: number; y: number }): Layer | undefined => {
    const window6 = pending.slice(0, 6);
    if (window6.length === 0) return undefined;
    let best = window6[0];
    let bestDist = Infinity;
    for (const l of window6) {
      const d = Math.hypot(l.rect.left - from.x, l.rect.top - from.y);
      if (d < bestDist) {
        bestDist = d;
        best = l;
      }
    }
    pending.splice(pending.indexOf(best), 1);
    return best;
  };

  const work = async (index: number) => {
    // Tony arrive la première ; les outils suivants entrent par le bord le plus proche.
    if (index > 0) await sleep(index * arrivalMs);
    if (opts.isStopped()) return;

    const def = toolFor(index);
    const el = createToolElement(def);
    const startX = window.scrollX + (index % 2 === 0 ? -40 : window.innerWidth + 40);
    const startY = window.scrollY + 80 + index * 30;
    el.style.transform = `translate(${startX}px, ${startY}px)`;
    opts.host.appendChild(el);
    const crew: Crew = { def, el, at: { x: startX, y: startY } };

    try {
      while (!opts.isStopped()) {
        const layer = takeNearest(crew.at);
        if (!layer) break;

        const x = layer.rect.left - 18;
        const y = layer.rect.top - 18;
        const dist = Math.hypot(x - crew.at.x, y - crew.at.y);
        await moveTo(crew, x, y, Math.min(600, Math.max(220, dist * 0.6)) / opts.speed);

        const style: FrameStyle = { color: def.color, width: def.width };
        const handle: FrameHandle = await opts.frames.draw(layer, style);

        const el2 = layer.el as HTMLElement;
        const vertical = el2.tagName === "IMG" || el2.querySelector("canvas") !== null;
        const duration = Math.min(400, Math.max(120, layer.rect.width * 0.6)) / opts.speed;
        const from = vertical ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)";
        const anim = el2.animate([{ clipPath: from }, { clipPath: "inset(0 0 0 0)" }], {
          duration,
          easing: EASE,
          fill: "forwards",
        });
        await anim.finished.catch(() => undefined);
        el2.classList.remove("rd-hidden");
        anim.cancel();

        await handle.clear();
      }
    } finally {
      el.remove();
    }
  };

  await Promise.all(Array.from({ length: count }, (_, i) => work(i)));
  // Les calques restants (si l'équipe s'est arrêtée) sont révélés d'un coup.
  for (const layer of layers) layer.el.classList.remove("rd-hidden");
}
