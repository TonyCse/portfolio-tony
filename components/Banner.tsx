"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { useTheme } from "next-themes";
import LiquidEther from "./LiquidEther";

/* Palette de la DA : uniquement les gris du thème, clair comme sombre. */
const LIGHT = {
  colors: ["#D2D2CB", "#A3A39D", "#5E5E59"],
  lightMode: true,
  /* Dégradé de repli, visible tant que le fluide ne dessine pas (ex. réduire les animations). */
  fallback:
    "radial-gradient(ellipse 60% 80% at 15% 40%, rgba(94,94,89,0.35), transparent 70%), radial-gradient(ellipse 50% 70% at 70% 60%, rgba(163,163,157,0.35), transparent 70%), radial-gradient(ellipse 40% 60% at 90% 20%, rgba(210,210,203,0.7), transparent 70%), #ffffff",
};

const DARK = {
  colors: ["#29292B", "#5E5E59", "#A3A39D"],
  lightMode: false,
  fallback:
    "radial-gradient(ellipse 60% 80% at 15% 40%, rgba(94,94,89,0.4), transparent 70%), radial-gradient(ellipse 50% 70% at 70% 60%, rgba(163,163,157,0.2), transparent 70%), radial-gradient(ellipse 40% 60% at 90% 20%, rgba(41,41,43,0.9), transparent 70%), #151516",
};

/* Bannière animée (composant LiquidEther de reactbits, sans dépendance). */
const noopSubscribe = () => () => {};

export default function Banner() {
  const { resolvedTheme } = useTheme();
  // Le serveur et le premier rendu client utilisent la palette claire ; le thème réel s'applique après l'hydratation.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const palette = mounted && resolvedTheme === "dark" ? DARK : LIGHT;
  const background: CSSProperties = { background: palette.fallback };

  return (
    <div
      className="relative h-[150px] overflow-hidden border-b border-line"
      style={background}
    >
      <LiquidEther
        className="absolute inset-0"
        colors={palette.colors}
        lightMode={palette.lightMode}
        backgroundColor="transparent"
      />
    </div>
  );
}
