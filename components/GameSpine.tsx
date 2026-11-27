import type { CSSProperties } from "react";
import type { Game, GameBody, Platform } from "@/data/games";

/* Couleurs fixes, pas thématisées : ce sont des boîtes de jeu. */
const PLATFORM: Record<Platform, { band: string; text: string; width: number; height: number }> = {
  Switch: { band: "#D7262C", text: "#FFFFFF", width: 27, height: 170 },
  PS5: { band: "#FFFFFF", text: "#121212", width: 34, height: 172 },
  PC: { band: "#121212", text: "#FFFFFF", width: 38, height: 186 },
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

/** Tranche d'une boîte de jeu : bandeau de plateforme, puis titre vertical. */
export default function GameSpine({ title, platform, body, tilted = false }: Game) {
  const p = PLATFORM[platform];

  const spine: CSSProperties = {
    width: p.width,
    height: p.height,
    flex: "none",
    border: "1.5px solid var(--ink)",
    borderBottom: 0,
    borderRadius: "3px 3px 0 0",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    ...(tilted && { marginLeft: 10, transform: "rotate(8deg)", transformOrigin: "bottom left" }),
  };

  const band: CSSProperties = {
    height: 36,
    flex: "none",
    background: p.band,
    color: p.text,
    writingMode: "vertical-rl",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-mono)",
    fontSize: 9,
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
    padding: "10px 0",
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    fontWeight: 500,
  };

  return (
    <div style={spine}>
      <div style={band}>{platform === "Switch" ? "SWITCH" : platform}</div>
      <div style={face}>{title}</div>
    </div>
  );
}
