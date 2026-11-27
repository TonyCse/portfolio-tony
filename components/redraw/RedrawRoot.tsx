"use client";

import { useEffect } from "react";

/* Mode « redessiner » : écoute l'évènement de démarrage, charge le moteur au premier usage
   (import() : rien ne pèse sur le chargement initial). ?redraw=debug numérote les calques. */

type State = { running: boolean };

function emitState(running: boolean) {
  window.dispatchEvent(new CustomEvent<State>("redraw:state", { detail: { running } }));
}

function debugOverlay(engineLayers: { rect: { top: number; left: number; width: number; height: number }; index: number }[]) {
  const overlay = document.createElement("div");
  overlay.id = "redraw-debug";
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText =
    "position:absolute;inset:0 auto auto 0;width:100%;height:" +
    document.documentElement.scrollHeight +
    "px;pointer-events:none;z-index:9999";

  for (const layer of engineLayers) {
    const box = document.createElement("div");
    box.style.cssText =
      `position:absolute;top:${layer.rect.top}px;left:${layer.rect.left}px;` +
      `width:${layer.rect.width}px;height:${layer.rect.height}px;` +
      "outline:1px dashed rgba(215,38,44,.7);outline-offset:-1px";
    const label = document.createElement("span");
    label.textContent = String(layer.index);
    label.style.cssText =
      "position:absolute;top:0;left:0;background:#D7262C;color:#fff;" +
      "font:600 10px/1 monospace;padding:2px 3px;border-radius:0 0 3px 0";
    box.appendChild(label);
    overlay.appendChild(box);
  }
  document.body.appendChild(overlay);
  return overlay;
}

export default function RedrawRoot() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const debug = params.get("redraw") === "debug";
    let running = false;
    let stopped = false;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    if (debug) {
      import("./engine").then(({ detectLayers }) => {
        if (cancelled) return;
        const root = document.querySelector("[data-redraw-root]");
        if (!root) return;
        const layers = detectLayers(root);
        console.info(`[redraw] ${layers.length} calques détectés`);
        const overlay = debugOverlay(layers);
        cleanup = () => overlay.remove();
      });
    }

    const onStart = async () => {
      if (running || debug) return;
      running = true;
      stopped = false;
      emitState(true);

      // Remonter en haut, en défilement instantané, avant de mesurer.
      window.scrollTo({ top: 0, behavior: "instant" });

      const engine = await import("./engine");
      const root = document.querySelector("[data-redraw-root]");
      if (!root) {
        running = false;
        emitState(false);
        return;
      }

      const layers = engine.detectLayers(root);

      const overlay = document.createElement("div");
      overlay.setAttribute("aria-hidden", "true");
      overlay.style.cssText =
        "position:absolute;inset:0 auto auto 0;width:100%;height:0;pointer-events:none;z-index:50";
      document.body.appendChild(overlay);

      const frameLib = await import("./frames");
      const rulers = frameLib.createRulers(document.body);
      const frames = frameLib.createFrames(overlay, 1, rulers);

      engine.hideLayers(layers);
      // 12 outils sur ordinateur, 5 sur mobile.
      const maxTools = window.matchMedia("(min-width: 1260px)").matches ? 12 : 5;
      await engine.runCrew(layers, {
        speed: 1,
        maxTools,
        host: overlay,
        frames,
        isStopped: () => stopped,
      });

      // Rien ne reste derrière : classes, cadres, règles et overlay retirés.
      frames.dispose();
      rulers.dispose();
      for (const layer of layers) layer.el.classList.remove("rd-hidden");
      overlay.remove();
      running = false;
      emitState(false);
    };

    const onStop = () => {
      stopped = true;
    };

    window.addEventListener("redraw:start", onStart);
    window.addEventListener("redraw:stop", onStop);
    return () => {
      cancelled = true;
      cleanup?.();
      window.removeEventListener("redraw:start", onStart);
      window.removeEventListener("redraw:stop", onStop);
    };
  }, []);

  return null;
}
