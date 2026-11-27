"use client";

import { useTheme } from "next-themes";
import LiquidEther from "./LiquidEther";

/* Palette de la DA : accent jaune, et les gris du thème en clair comme en sombre. */
const LIGHT = { colors: ["#F2B705", "#D2D2CB", "#5E5E59"], lightMode: true };
const DARK = { colors: ["#F2B705", "#29292B", "#A3A39D"], lightMode: false };

/* Bannière animée (composant LiquidEther de reactbits, sans dépendance). */
export default function Banner() {
  const { resolvedTheme } = useTheme();
  const palette = resolvedTheme === "dark" ? DARK : LIGHT;

  return (
    <div className="relative h-[150px] overflow-hidden border-b border-line bg-paper">
      <LiquidEther
        className="absolute inset-0"
        colors={palette.colors}
        lightMode={palette.lightMode}
        backgroundColor="transparent"
      />
    </div>
  );
}
