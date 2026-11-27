import type { CSSProperties } from "react";
import type { Manga, MangaStyle } from "@/data/mangas";
import ShelfBook from "./ShelfBook";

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

/* Proportions d'une couverture de manga : largeur ≈ 0,68 × hauteur. */
const COVER_RATIO = 0.68;

/** Tranche de manga : titre vertical et volume, couverture ouverte au clic. */
export default function MangaSpine({ title, volume, width, height, style, tilted = false }: Manga) {
  const s = STYLE[style];
  const coverWidth = Math.round(height * COVER_RATIO);

  const spine: CSSProperties = {
    ...s.surface,
    position: "relative",
    width: "100%",
    height: "100%",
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
  };

  const cover = (
    <span
      className="flex size-full flex-col items-center justify-center gap-2 border border-ink p-3 text-center"
      style={{ ...s.surface, fontFamily: "var(--font-mono)" }}
    >
      <span className="text-[13px] font-medium leading-tight">{title}</span>
      <span className="text-[11px]">{volume}</span>
    </span>
  );

  return (
    <ShelfBook
      height={height}
      width={width}
      coverWidth={coverWidth}
      label={`${title}, tome ${volume}`}
      spine={
        <span style={spine}>
          {title}
          <span>{volume}</span>
        </span>
      }
      cover={cover}
      style={{
        ...(tilted && { marginLeft: 10, transform: "rotate(9deg)", transformOrigin: "bottom left" }),
        ...style,
      }}
    />
  );
}
