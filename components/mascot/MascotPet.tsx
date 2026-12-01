"use client";

import { useEffect, useRef } from "react";
import { CELL, SPRITE_SHEET, SPRITE_SRC, arrived, createMachine, dragTo, frameName, frameOf, release, startGrab, update, type Machine, type Pos } from "./mascotMachine";

/* Point d'une balade : au hasard, dans la moitié basse de l'écran (là où elle vit). */
function randomSpot(w: number, h: number): Pos {
  return { x: 40 + Math.random() * Math.max(0, w - 80), y: h * 0.45 + Math.random() * Math.max(0, h * 0.55 - 80) };
}
import { MASCOT_EVENT, readHidden } from "./mascotPrefs";

/* Mascotte qui suit le curseur. Ordinateur uniquement, et pas si l'utilisateur a réduit les animations.
   On peut l'attraper à la souris : elle pend par la capuche, puis tombe quand on la lâche.
   Elle s'arrête quand l'utilisateur la masque ou quand l'onglet est caché.
   La position et la case du sprite sont écrites directement dans le DOM, une seule boucle rAF. */
export default function MascotPet() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    // Ordinateur : elle suit le curseur. Tactile : elle se balade seule (pauses, café, code, essoufflement).
    const autonomous = !fine;
    let wander: Pos | null = null;
    let pauseLeft = 1;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let m: Machine = createMachine(w, h);
    let mouse: Pos | null = null;
    let moved = false;
    let last = performance.now();
    let raf = 0;
    let userHidden = readHidden();

    // Glisser : échantillons récents du pointeur, pour mesurer la vitesse au lâcher.
    let dragging = false;
    let downAt: Pos = { x: 0, y: 0 };
    let samples: { x: number; y: number; t: number }[] = [];
    let lastDragT = 0;

    const render = () => {
      const f = frameOf(frameName(m));
      const dx = m.pos.x - f.anchor[0];
      const dy = m.pos.y - f.anchor[1];
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      el.style.backgroundPosition = `${-f.col * CELL}px ${-f.row * CELL}px`;
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (autonomous) {
        // Au repos sur un point, elle marque une pause de 2 à 4 s, puis repart vers un autre point.
        if (m.mode === "idle" && (!wander || arrived(m, wander))) {
          pauseLeft -= dt;
          if (pauseLeft <= 0) {
            wander = randomSpot(w, h);
            pauseLeft = 2 + Math.random() * 2;
          }
        }
        m = update(m, dt, wander, false, w, h);
      } else {
        m = update(m, dt, mouse, moved, w, h);
        moved = false;
      }
      render();
      raf = requestAnimationFrame(loop);
    };

    // Affichée seulement si l'utilisateur ne l'a pas masquée et que l'onglet est visible.
    const apply = () => {
      const on = !userHidden && !document.hidden;
      el.style.display = on ? "block" : "none";
      if (on && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (!on && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onWindowMove = (e: PointerEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
      moved = true;
    };

    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      dragging = true;
      downAt = { x: e.clientX, y: e.clientY };
      samples = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
      lastDragT = performance.now();
      m = startGrab(m, { x: e.clientX, y: e.clientY });
      document.documentElement.classList.add("mascot-grabbed");
      document.body.style.userSelect = "none";
      // Curseur masqué pendant le clic maintenu ; il revient au relâchement (onUp).
      el.style.cursor = "none";
    };

    const onDrag = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dt = (now - lastDragT) / 1000;
      lastDragT = now;
      m = dragTo(m, { x: e.clientX, y: e.clientY }, dt);
      samples.push({ x: e.clientX, y: e.clientY, t: now });
      samples = samples.filter((s) => now - s.t < 120);
    };

    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      const first = samples[0];
      const lastS = samples[samples.length - 1];
      const span = first && lastS ? (lastS.t - first.t) / 1000 : 0;
      const v = span > 0 ? { x: (lastS.x - first.x) / span, y: (lastS.y - first.y) / span } : { x: 0, y: 0 };
      const movedPx = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
      m = release(m, v, movedPx, w, h);
      document.documentElement.classList.remove("mascot-grabbed");
      document.body.style.userSelect = "";
      el.style.cursor = "grab";
    };

    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
    };

    const onPref = (e: Event) => {
      userHidden = (e as CustomEvent<{ hidden: boolean }>).detail.hidden;
      apply();
    };

    const onVisibility = () => apply();

    el.style.cursor = "grab";
    render();
    apply();
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onDrag);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener(MASCOT_EVENT, onPref);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onDrag);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener(MASCOT_EVENT, onPref);
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.classList.remove("mascot-grabbed");
      document.body.style.userSelect = "";
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed left-0 top-0 z-[45] hidden"
      style={{
        width: CELL,
        height: CELL,
        backgroundImage: `url(${SPRITE_SRC})`,
        backgroundSize: `${SPRITE_SHEET.width}px ${SPRITE_SHEET.height}px`,
        backgroundRepeat: "no-repeat",
        imageRendering: "auto",
        pointerEvents: "auto",
        touchAction: "none",
        willChange: "transform",
      }}
    />
  );
}
