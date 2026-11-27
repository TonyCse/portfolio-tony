"use client";

import { useEffect, useState } from "react";

/* Bouton « redessiner ». floating : pastille fixe en haut à gauche (≥ 1260px).
   link : lien dans le footer (< 1260px). Il disparaît si l'utilisateur réduit les animations. */
export default function RedrawButton({ variant }: { variant: "floating" | "link" }) {
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onState = (e: Event) => setBusy((e as CustomEvent<{ running: boolean }>).detail.running);
    window.addEventListener("redraw:state", onState);
    return () => window.removeEventListener("redraw:state", onState);
  }, []);

  const start = () => {
    if (busy) return;
    window.dispatchEvent(new CustomEvent("redraw:start"));
  };

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={start}
        aria-label="Redessiner la page en animation"
        aria-disabled={busy}
        className="inline-flex min-h-11 items-center font-mono text-[12px] text-muted hover:opacity-70 min-[1260px]:hidden motion-reduce:hidden"
      >
        redessiner la page ↻
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={start}
      aria-label="Redessiner la page en animation"
      aria-disabled={busy}
      className="fixed left-4 top-4 z-40 hidden min-h-11 min-w-11 items-center gap-2 rounded-full px-3 py-2 min-[1260px]:inline-flex motion-reduce:hidden"
    >
      <span className="inline-flex h-8 items-center gap-2 rounded-full border border-line bg-paper px-3 font-mono text-[11px] tracking-[0.08em] text-ink">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
          <path d="M14 6l3 3" />
        </svg>
        REDESSINER
      </span>
    </button>
  );
}
