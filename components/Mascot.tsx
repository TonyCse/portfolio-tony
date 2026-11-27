"use client";

import Image from "next/image";
import { useState } from "react";

/* Dimensions aux proportions réelles de chaque fichier (la neutre n'est pas carrée). */
const NEUTRAL = { src: "/mascot-neutral.png", width: 136, height: 124 };
const WOW = { src: "/mascot-wow.png", width: 136, height: 136 };

/** Mascotte cliquable : alterne entre l'expression neutre et l'expression surprise. */
export default function Mascot() {
  const [wow, setWow] = useState(false);
  const current = wow ? WOW : NEUTRAL;

  return (
    <button
      type="button"
      onClick={() => setWow((v) => !v)}
      aria-label="Changer l'expression de la mascotte"
      className="mascot flex h-[136px] w-[136px] shrink-0 items-end justify-center cursor-pointer rounded-full transition-transform duration-[250ms] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc"
    >
      <Image
        src={current.src}
        alt={
          wow
            ? "Mascotte de Tony, l'air surpris"
            : "Mascotte de Tony : chignon, lunettes rondes, barbe, sweat gris"
        }
        width={current.width}
        height={current.height}
        priority={!wow}
        className="block drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)]"
      />
    </button>
  );
}
