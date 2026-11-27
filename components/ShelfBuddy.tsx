"use client";

import { useEffect, useRef } from "react";

/* Mascotte assise sur le coin haut droit de la carte d'étagères. Animations en CSS (globals.css) ;
   ce composant ne fait que déclencher le coucou et mettre les animations en pause.
   Il doit être rendu dans un conteneur `relative` qui entoure la carte (le cadre coupe le contenu qui dépasse). */

const FIRST_WAVE_DELAY = 400;
const MIN_GAP = 8000;
const RANDOM_GAP = 4000;

/* `corner` : coin haut droit ; `center` : milieu du bord haut. Le conteneur parent doit être `relative`. */
const POSITION = {
  corner: "right-6 max-[680px]:right-4",
  center: "left-1/2 -ml-[49.5px]",
} as const;

export default function ShelfBuddy({ position = "corner" }: { position?: keyof typeof POSITION }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const host = root?.parentElement;
    if (!root || !body || !host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let firstShown = false;
    let loopTimer = 0;
    let firstTimer = 0;

    const isActive = () => inView && !document.hidden;

    const syncPause = () => {
      root.dataset.paused = String(!isActive());
    };

    const wave = () => {
      if (reduce.matches || body.classList.contains("is-waving")) return;
      body.classList.add("is-waving");
    };

    // Coucou au hasard, toutes les 8 à 12 s, tant que la carte est visible.
    const stopLoop = () => window.clearTimeout(loopTimer);
    const startLoop = () => {
      stopLoop();
      if (!isActive() || reduce.matches) return;
      loopTimer = window.setTimeout(() => {
        wave();
        startLoop();
      }, MIN_GAP + Math.random() * RANDOM_GAP);
    };

    const onAnimationEnd = (e: AnimationEvent) => {
      if (e.animationName === "body-wave") body.classList.remove("is-waving");
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.4;
        syncPause();
        if (inView) {
          if (!firstShown) {
            firstShown = true;
            firstTimer = window.setTimeout(wave, FIRST_WAVE_DELAY);
          }
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.4 },
    );

    const onVisibility = () => {
      syncPause();
      if (isActive()) startLoop();
      else stopLoop();
    };

    syncPause();
    io.observe(host);
    body.addEventListener("animationend", onAnimationEnd);
    root.addEventListener("pointerenter", wave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      stopLoop();
      window.clearTimeout(firstTimer);
      body.removeEventListener("animationend", onAnimationEnd);
      root.removeEventListener("pointerenter", wave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`footer-buddy pointer-events-auto absolute top-[-100px] h-[127px] w-[99px] max-[680px]:origin-[100%_100px] max-[680px]:scale-[.8] ${POSITION[position]}`}
    >
      <div ref={bodyRef} className="fb-body" />
      <div className="fb-legs" />
    </div>
  );
}
