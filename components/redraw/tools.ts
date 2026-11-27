/* Outils de dessin : une couleur, une étiquette manuscrite, une icône. */

export type ToolKind = "mascot" | "pen" | "highlighter";

export type ToolDef = {
  id: string;
  label: string;
  color: string;
  /** Épaisseur du cadre tracé. */
  width: number;
  kind: ToolKind;
};

const PALETTE: Omit<ToolDef, "id" | "label">[] = [
  { color: "var(--ink)", width: 1.5, kind: "pen" }, // crayon
  { color: "var(--pen-blue)", width: 1.5, kind: "pen" }, // bic bleu
  { color: "var(--pen-red)", width: 1.5, kind: "pen" }, // bic rouge
  { color: "var(--acc)", width: 6, kind: "highlighter" }, // surligneur
];

const NAMES = ["crayon", "bic bleu", "bic rouge", "surligneur"];

/** Tony est toujours l'outil n° 1 ; les suivants tournent dans la palette, avec un numéro au-delà. */
export function toolFor(index: number): ToolDef {
  if (index === 0) return { id: "tony", label: "tony", color: "var(--ink)", width: 1.5, kind: "mascot" };
  const slot = (index - 1) % PALETTE.length;
  const round = Math.floor((index - 1) / PALETTE.length);
  const base = NAMES[slot];
  return {
    id: `tool-${index}`,
    label: round === 0 ? base : `${base} ${round + 1}`,
    ...PALETTE[slot],
  };
}

/** Élément visuel de l'outil : mascotte pour Tony, petit crayon coloré sinon, avec son étiquette. */
export function createToolElement(def: ToolDef): HTMLElement {
  const wrap = document.createElement("div");
  wrap.style.cssText =
    "position:absolute;top:0;left:0;pointer-events:none;will-change:transform;z-index:55;" +
    "display:flex;align-items:flex-start;gap:2px";

  if (def.kind === "mascot") {
    const img = document.createElement("img");
    img.src = "/mascots/neutral.png";
    img.alt = "";
    img.width = 30;
    img.height = 30;
    img.style.cssText = "width:30px;height:30px;display:block";
    wrap.appendChild(img);
  } else {
    const svgNs = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("width", "22");
    svg.setAttribute("height", "22");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.style.cssText = "display:block;overflow:visible";
    const body = document.createElementNS(svgNs, "path");
    body.setAttribute("d", def.kind === "highlighter" ? "M4 20l5-1 11-11-4-4L5 15z" : "M4 20l4-1 11-11-3-3L5 16z");
    body.setAttribute("fill", def.color);
    body.setAttribute("stroke", "var(--ink)");
    body.setAttribute("stroke-width", "1");
    body.setAttribute("opacity", def.kind === "highlighter" ? "0.6" : "1");
    svg.appendChild(body);
    wrap.appendChild(svg);
  }

  const tag = document.createElement("span");
  tag.textContent = def.label;
  tag.style.cssText =
    `margin-top:4px;padding:1px 5px;border-radius:4px;background:${def.color};color:var(--paper);` +
    "font:400 15px/1.2 var(--font-hand),cursive;white-space:nowrap";
  wrap.appendChild(tag);
  return wrap;
}
