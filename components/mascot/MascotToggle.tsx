"use client";

import { MASCOT_EVENT, readHidden, writeHidden } from "./mascotPrefs";

/* Lien du footer : masque ou affiche la mascotte. Caché sur tactile (pas de souris, pas de mascotte). */
export default function MascotToggle() {
  const toggle = () => {
    const hidden = !readHidden();
    writeHidden(hidden);
    window.dispatchEvent(new CustomEvent(MASCOT_EVENT, { detail: { hidden } }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center text-[11px] underline underline-offset-2 hover:opacity-70 pointer-coarse:hidden"
    >
      masquer / afficher la mascotte
    </button>
  );
}
