import type { CSSProperties } from "react";
import Image from "next/image";
import type { Game, GameBody, Platform } from "@/data/games";
import ShelfBook from "./ShelfBook";

/* Couleurs fixes, pas thématisées : ce sont des boîtes de jeu. Hauteurs agrandies. */
const PLATFORM: Record<Platform, { band: string; text: string; width: number; height: number }> = {
  Switch: { band: "#D7262C", text: "#FFFFFF", width: 25, height: 330 },
  PS5: { band: "#FFFFFF", text: "#121212", width: 38, height: 330 },
  PS2: { band: "#121212", text: "#FFFFFF", width: 30, height: 330 },
  PC: { band: "#121212", text: "#FFFFFF", width: 24, height: 330 },
};

const BODY: Record<GameBody, CSSProperties> = {
  white: { background: "#FFFFFF", color: "#121212" },
  ink: { background: "var(--ink)", color: "var(--bg)" },
  hatch: {
    background: "repeating-linear-gradient(-45deg, var(--hatch) 0 1px, transparent 1px 6px)",
    color: "var(--ink)",
  },
  acc: { background: "var(--acc)", color: "#121212" },
  paper: { background: "var(--paper)", color: "var(--ink)" },
};

/** Boîte de jeu : tranche fermée, jaquette ouverte au clic, aux proportions réelles. */
export default function GameSpine({ title, platform, body, tilted = false, image, front, spineRatio, coverRatio }: Game) {
  const p = PLATFORM[platform];
  const coverWidth = Math.round(p.height * (coverRatio ?? 0.61));
  const spineWidth = image ? Math.max(14, Math.round(p.height * (spineRatio ?? 0.08))) : p.width;

  const tiltStyle: CSSProperties | undefined = tilted
    ? { marginLeft: 10, transform: "rotate(8deg)", transformOrigin: "bottom left" }
    : undefined;

  const spineFrame: CSSProperties = {
    position: "relative",
    width: "100%",
    height: "100%",
    border: "1.5px solid var(--ink)",
    borderBottom: 0,
    borderRadius: "3px 3px 0 0",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  };

  let spine;
  if (image) {
    spine = (
      <span style={spineFrame}>
        <Image src={image} alt="" fill sizes={`${spineWidth}px`} className="object-fill" />
      </span>
    );
  } else {
    const band: CSSProperties = {
      height: 40,
      flex: "none",
      background: p.band,
      color: p.text,
      writingMode: "vertical-rl",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: "0.12em",
    };
    const face: CSSProperties = {
      ...BODY[body],
      flex: 1,
      writingMode: "vertical-rl",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start",
      padding: "12px 0",
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      fontWeight: 500,
    };
    spine = (
      <span style={spineFrame}>
        <span style={band}>{platform === "Switch" ? "SWITCH" : platform}</span>
        <span style={face}>{title}</span>
      </span>
    );
  }

  const cover = front ? (
    <span className="relative block size-full">
      <Image src={front} alt={title} fill sizes={`${coverWidth}px`} className="object-cover" />
      {platform === "PC" && (
        <span className="absolute inset-x-0 top-0 flex h-9 items-center justify-center bg-[#121212] font-mono text-[13px] font-bold tracking-[0.12em] text-white">
          PC
        </span>
      )}
    </span>
  ) : (
    <span
      className="flex size-full flex-col items-center justify-center gap-2 border border-ink p-3 text-center"
      style={{ ...BODY[body], fontFamily: "var(--font-mono)" }}
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.08em]">{platform}</span>
      <span className="text-[14px] font-medium leading-tight">{title}</span>
    </span>
  );

  return (
    <ShelfBook
      height={p.height}
      width={spineWidth}
      coverWidth={coverWidth}
      label={`${title}, ${platform}`}
      spine={spine}
      cover={cover}
      style={tiltStyle}
    />
  );
}
