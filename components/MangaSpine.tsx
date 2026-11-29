import type { CSSProperties } from "react";
import Image from "next/image";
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

const VERTICAL: CSSProperties = { writingMode: "vertical-rl", fontFamily: "var(--font-mono)" };

/** Tranche de manga : tranche réelle, tranche dessinée en code, ou stylisée. La couverture s'ouvre au clic. */
export default function MangaSpine({
  title,
  volume,
  width,
  height,
  style,
  spineImage,
  spineCode,
  image,
  coverRatio,
  tilted = false,
}: Manga) {
  const s = STYLE[style];
  const coverWidth = Math.round(height * (coverRatio ?? 0.68));
  const label = `${title}, tome ${volume}`;
  const tilt = tiltStyle(tilted);

  const coverEl = image ? (
    <Image src={image} alt={title} fill sizes={`${coverWidth}px`} className="object-cover" />
  ) : null;

  if (spineImage) {
    return (
      <ShelfBook
        height={height}
        width={width}
        coverWidth={coverWidth}
        label={label}
        spine={
          <span className="relative block size-full overflow-hidden rounded-t-[3px] border-[1.5px] border-b-0 border-ink">
            <Image src={spineImage} alt="" fill sizes={`${width}px`} className="object-fill" />
          </span>
        }
        cover={coverEl}
        style={tilt}
      />
    );
  }

  if (spineCode) {
    const c = spineCode;
    // Hauteurs réservées : bandeau du haut (texte vertical « HONEN MANGA »), bandeau du bas,
    // et une zone sous le titre pour le numéro de tome, pour que rien ne se chevauche.
    const topH = c.band ? 92 : 0;
    const bottomH = c.bottomBand || c.bottomText ? 56 : 0;
    const volumeH = 20;
    const titleBottom = bottomH + volumeH + 8;
    const frame: CSSProperties = {
      display: "block",
      position: "relative",
      width: "100%",
      height: "100%",
      background: c.bg,
      color: c.text,
      borderRadius: "3px 3px 0 0",
      border: "1.5px solid var(--ink)",
      borderBottom: 0,
      boxSizing: "border-box",
      overflow: "hidden",
    };
    return (
      <ShelfBook
        height={height}
        width={width}
        coverWidth={coverWidth}
        label={label}
        spine={
          <span style={frame}>
            {c.band && (
              <span
                className="absolute inset-x-0 top-0 flex items-center justify-center"
                style={{ height: topH, background: c.band }}
              >
                <span
                  className="whitespace-nowrap text-[9px] font-bold tracking-[0.08em]"
                  style={{ writingMode: "vertical-rl", fontFamily: "var(--font-mono)", color: c.bandTextColor ?? c.text }}
                >
                  {c.bandText}
                </span>
              </span>
            )}
            <span
              className="absolute inset-x-0 flex items-center justify-center"
              style={{ top: topH, bottom: titleBottom }}
            >
              <span
                className="whitespace-nowrap font-bold"
                style={{ fontSize: c.titleSize ?? 13, ...VERTICAL }}
              >
                {title}
              </span>
            </span>
            <span
              className="absolute inset-x-0 flex items-center justify-center text-[11px] font-medium"
              style={{ bottom: bottomH + 4, height: volumeH, fontFamily: "var(--font-mono)" }}
            >
              {volume}
            </span>
            {(c.bottomBand || c.bottomText) && (
              <span
                className="absolute inset-x-0 bottom-0 flex items-center justify-center"
                style={{
                  height: bottomH,
                  background: c.bottomBand ?? "transparent",
                  color: c.bottomTextColor ?? c.text,
                }}
              >
                <span
                  className="whitespace-nowrap text-[9px] font-bold"
                  style={{ writingMode: "vertical-rl", fontFamily: "var(--font-mono)" }}
                >
                  {c.bottomText}
                </span>
              </span>
            )}
          </span>
        }
        cover={coverEl}
        style={tilt}
      />
    );
  }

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

  const cover = image ? (
    <Image src={image} alt={title} fill sizes={`${coverWidth}px`} className="object-cover" />
  ) : (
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
      label={label}
      spine={
        <span style={spine}>
          {title}
          <span>{volume}</span>
        </span>
      }
      cover={cover}
      style={tilt}
    />
  );
}

function tiltStyle(tilted: boolean): CSSProperties | undefined {
  return tilted ? { marginLeft: 10, transform: "rotate(9deg)", transformOrigin: "bottom left" } : undefined;
}
