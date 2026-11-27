import type { Layer } from "./engine";
import { sketchRect } from "./sketchRect";

/* Cadres, dimensions, repères et règles du mode « redessiner ». Tout est en coordonnées du document
   (overlay absolu), sauf les règles, qui sont fixées à l'écran. Chaque cadre a sa poignée
   de nettoyage : plusieurs outils peuvent dessiner en même temps. */

const MIN_W = 24;
const MIN_H = 12;
const FRAME_MS = 140;
const FADE_MS = 90;
const EASE = "cubic-bezier(.4,0,.2,1)";
const SVG_NS = "http://www.w3.org/2000/svg";

export type FrameStyle = { color: string; width: number };
export type FrameHandle = { clear(): Promise<void> };
export type Frames = {
  draw(layer: Layer, style: FrameStyle): Promise<FrameHandle>;
  dispose(): void;
};

/* ---- Règles fixées, avec une surbrillance sur le calque en cours ---- */

export function createRulers(host: HTMLElement) {
  const top = document.createElement("div");
  const left = document.createElement("div");
  const topHi = document.createElement("div");
  const leftHi = document.createElement("div");

  const bar =
    "position:fixed;background-color:var(--paper);color:var(--muted);font:500 9px/1 var(--font-mono),monospace;z-index:60;pointer-events:none;";
  top.style.cssText = bar + "top:0;left:0;right:0;height:18px;border-bottom:1px solid var(--line);" +
    "background-image:repeating-linear-gradient(90deg,var(--muted) 0 1px,transparent 1px 50px);" +
    "background-size:100% 6px;background-repeat:repeat-x;background-position:var(--rd-sx,0px) bottom;";
  left.style.cssText = bar + "top:0;bottom:0;left:0;width:18px;border-right:1px solid var(--line);" +
    "background-image:repeating-linear-gradient(180deg,var(--muted) 0 1px,transparent 1px 50px);" +
    "background-size:6px 100%;background-repeat:repeat-y;background-position:right var(--rd-sy,0px);";

  const hi = "position:absolute;background:rgba(215,38,44,.35);pointer-events:none;";
  topHi.style.cssText = hi + "top:0;height:18px;display:none";
  leftHi.style.cssText = hi + "left:0;width:18px;display:none";
  top.appendChild(topHi);
  left.appendChild(leftHi);
  host.appendChild(top);
  host.appendChild(left);

  const onScroll = () => {
    top.style.setProperty("--rd-sx", `${-window.scrollX}px`);
    left.style.setProperty("--rd-sy", `${-window.scrollY}px`);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  return {
    highlight(layer: Layer) {
      topHi.style.display = "block";
      topHi.style.left = `${layer.rect.left - window.scrollX}px`;
      topHi.style.width = `${layer.rect.width}px`;
      leftHi.style.display = "block";
      leftHi.style.top = `${layer.rect.top - window.scrollY}px`;
      leftHi.style.height = `${layer.rect.height}px`;
    },
    dispose() {
      window.removeEventListener("scroll", onScroll);
      top.remove();
      left.remove();
    },
  };
}

/* ---- Cadres, étiquettes et repères, dans l'overlay du document ---- */

export function createFrames(host: HTMLElement, speed: number, rulers: { highlight(l: Layer): void }): Frames {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", String(document.documentElement.scrollHeight));
  svg.style.cssText = "position:absolute;top:0;left:0;overflow:visible;pointer-events:none";
  host.appendChild(svg);

  const duration = (ms: number) => ms / speed;
  const fade = (el: Element, from: number, to: number, ms: number) =>
    (el as HTMLElement).animate([{ opacity: from }, { opacity: to }], {
      duration: duration(ms),
      easing: EASE,
      fill: "forwards",
    }).finished.catch(() => undefined);

  return {
    async draw(layer, style) {
      rulers.highlight(layer);
      const { left, top, width, height } = layer.rect;
      const owned: Element[] = [];
      const handle: FrameHandle = {
        async clear() {
          await Promise.all(owned.map((el) => fade(el, 1, 0, FADE_MS)));
          for (const el of owned) el.remove();
        },
      };
      if (width < MIN_W || height < MIN_H) return handle;

      // Cadre à main levée, tracé avec pathLength = 1.
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", sketchRect(left, top, width, height));
      path.setAttribute("pathLength", "1");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", style.color);
      path.setAttribute("stroke-width", String(style.width));
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-dasharray", "1 1");
      path.setAttribute("opacity", style.width > 3 ? "0.5" : "1");
      svg.appendChild(path);
      owned.push(path);
      await path
        .animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: duration(FRAME_MS),
          easing: EASE,
          fill: "forwards",
        })
        .finished.catch(() => undefined);

      // Repères rouges fins, alignés sur les bords du calque.
      const guideH = document.createElement("div");
      guideH.style.cssText =
        `position:absolute;left:0;top:${top}px;width:100%;height:0;border-top:1px dashed rgba(215,38,44,.5);pointer-events:none`;
      const guideV = document.createElement("div");
      guideV.style.cssText =
        `position:absolute;top:0;left:${left}px;height:100%;width:0;border-left:1px dashed rgba(215,38,44,.5);pointer-events:none`;
      host.appendChild(guideH);
      host.appendChild(guideV);
      owned.push(guideH, guideV);

      // Dimensions écrites à la main, sous le coin bas-droit.
      const label = document.createElement("div");
      label.textContent = `${Math.round(width)} × ${Math.round(height)}`;
      label.style.cssText =
        `position:absolute;top:${top + height + 6}px;left:${left + width - 90}px;` +
        `font:400 17px/1 var(--font-hand),cursive;color:${style.color};white-space:nowrap;pointer-events:none`;
      host.appendChild(label);
      owned.push(label);
      await fade(label, 0, 1, 120);

      return handle;
    },

    dispose() {
      svg.remove();
    },
  };
}
