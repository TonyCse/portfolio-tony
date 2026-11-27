"use client";

import dynamic from "next/dynamic";

/* La mascotte est chargée après la page : pas de SSR, rien au chargement initial. */
const MascotPet = dynamic(() => import("./MascotPet"), { ssr: false });

export default function MascotLoader() {
  return <MascotPet />;
}
