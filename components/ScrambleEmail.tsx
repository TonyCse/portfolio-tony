"use client";

import { useEffect, useState } from "react";

/* Adresse e-mail : la partie avant @ est un hash qui se mélange en continu.
   Survol ou focus : les caractères se résolvent un à un. Sortie : le hash repart.
   Le nom est stocké encodé (pas écrit en clair dans le HTML) ; @hotmail.com reste lisible. */

const LOCAL = atob("dG9ueWNzZXJlc3pueWFr");
const DOMAIN = "@hotmail.com";
const LEN = LOCAL.length;
const CHARS = "0123456789abcdef";
const TICK_MS = 60;

type Scramble = { on: boolean; n: number; tick: number };

/* Caractère de hash pour la position i au pas tick (déterministe : pas de décalage à l'hydratation). */
function hashChar(i: number, tick: number) {
  return CHARS[(tick * 7 + i * 5 + ((i * tick) % 11)) % CHARS.length];
}

export default function ScrambleEmail() {
  const [st, setSt] = useState<Scramble>({ on: false, n: 0, tick: 0 });

  // Animation continue du hash ; la progression vers le vrai texte avance d'une lettre par pas.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setSt((s) => ({
        on: s.on,
        n: s.on ? Math.min(LEN, s.n + 1) : Math.max(0, s.n - 1),
        tick: s.tick + 1,
      }));
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  function set(on: boolean) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSt((s) => ({ ...s, on, ...(reduced ? { n: on ? LEN : 0 } : {}) }));
  }

  const local = Array.from({ length: LEN }, (_, i) =>
    i < st.n ? LOCAL[i] : hashChar(i, st.tick),
  ).join("");

  return (
    <span
      tabIndex={0}
      onPointerEnter={() => set(true)}
      onPointerLeave={() => set(false)}
      onFocus={() => set(true)}
      onBlur={() => set(false)}
      className="cursor-default font-mono text-[16px] tabular-nums"
    >
      {local}
      {DOMAIN}
    </span>
  );
}
