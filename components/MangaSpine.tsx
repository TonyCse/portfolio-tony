import type { CSSProperties } from "react";
import type { Manga, MangaStyle } from "@/data/mangas";

const STYLE: Record<MangaStyle, { surface: CSSProperties; bordered: boolean }> = {
  ink: { surface: { background: "var(--ink)", color: "var(--bg)" }, bordered: false },
  paper: { surface: { background: "var(--paper)", color: "var(--ink)" }, bordered: true },
  acc: { surface: { background: "var(--acc)", color: "#121212" }, bordered: false },
  hatch: {
    surface: {
      background: "repeating-linear-gradient(-45deg, var(--hatch) 0 1px, transparent 1px 6px)",
      color: "var(--ink)",
    },
    bordered: true,
  },
};

/** Tranche de manga : titre vertical, numéro de volume en bas. */
export default function MangaSpine({ title, volume, width, height, style, tilted = false }: Manga) {
  const s = STYLE[style];

  const spine: CSSProperties = {
    ...s.surface,
    width,
    height,
    flex: "none",
    borderRadius: "3px 3px 0 0",
    writingMode: "vertical-rl",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 0",
    boxSizing: "border-box",
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    fontWeight: 500,
    ...(s.bordered && { border: "1.5px solid var(--ink)", borderBottom: 0 }),
    ...(tilted && { marginLeft: 10, transform: "rotate(9deg)", transformOrigin: "bottom left" }),
  };

  return (
    <div style={spine}>
      {title}
      <span>{volume}</span>
    </div>
  );
}
