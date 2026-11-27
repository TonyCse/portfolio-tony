"use client";

import { useEffect, useRef, useState } from "react";

/** Copie l'adresse e-mail dans le presse-papier, puis affiche « copié ! » pendant 1,6 s. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // Presse-papier indisponible : rien à afficher, l'adresse reste lisible.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="inline-flex min-h-11 items-center rounded-[10px] border border-line bg-paper px-3 font-mono text-[12px] text-ink hover:border-muted"
    >
      {copied ? "copié !" : "copier"}
    </button>
  );
}
