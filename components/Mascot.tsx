"use client";

import Image from "next/image";
import { useState } from "react";

/** Mascotte cliquable : alterne entre l'expression neutre et l'expression surprise. */
export default function Mascot() {
  const [wow, setWow] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setWow((v) => !v)}
      aria-label="Changer l'expression de la mascotte"
      className="mascot block shrink-0 cursor-pointer rounded-full transition-transform duration-[250ms] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc"
    >
      <Image
        src={wow ? "/mascot-wow.png" : "/mascot-neutral.png"}
        alt={
          wow
            ? "Mascotte de Tony, l'air surpris"
            : "Mascotte de Tony : chignon, lunettes rondes, barbe, sweat gris"
        }
        width={136}
        height={136}
        className="block h-[136px] w-[136px] drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)]"
      />
    </button>
  );
}
