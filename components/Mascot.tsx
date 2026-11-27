"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";

const NEUTRAL_ALT = "Mascotte de Tony : chignon, lunettes rondes, barbe, sweat gris";
const WOW_ALT = "Mascotte de Tony, l'air surpris";

/* Mascotte : « wow » au survol sur ordinateur, et au tap sur téléphone et tablette.
   Sur ordinateur, le clic ne change rien. */
export default function Mascot() {
  const [wow, setWow] = useState(false);

  function onPointerEnter(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType === "mouse") setWow(true);
  }

  function onPointerLeave(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType === "mouse") setWow(false);
  }

  function onPointerUp(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse") setWow((v) => !v);
  }

  return (
    <button
      type="button"
      aria-label="Mascotte de Tony"
      aria-pressed={wow}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerUp={onPointerUp}
      onClick={(e) => {
        // Activation au clavier uniquement (les taps et clics souris sont gérés plus haut).
        if (e.detail === 0) setWow((v) => !v);
      }}
      className="mascot group relative flex h-[136px] w-[136px] shrink-0 cursor-pointer items-end justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc"
    >
      <Image
        src="/mascots/neutral.png"
        alt={wow ? "" : NEUTRAL_ALT}
        width={136}
        height={124}
        priority
        className={`block drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)] ${wow ? "hidden" : "block"}`}
      />
      <Image
        src="/mascots/wow.png"
        alt={wow ? WOW_ALT : ""}
        aria-hidden={!wow}
        width={136}
        height={136}
        className={`drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)] ${wow ? "block" : "hidden"}`}
      />
    </button>
  );
}
