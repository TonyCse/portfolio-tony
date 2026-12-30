"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaCheck, FaCircleInfo, FaRegCopy } from "react-icons/fa6";

/* Astuce affichée au survol de l'icône d'information. */
const HINT = "appuyez sur la touche c n'importe où sur la page pour copier mon e-mail";

/** Copie l'adresse e-mail, par le bouton ou par la touche C (partout sur le site), avec une notification. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hintId = useId();

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // Presse-papier indisponible : pas de notification, l'adresse reste lisible.
    }
  }, [email]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "c" || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      void copy();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [copy]);

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Copier l'adresse e-mail"
        className="inline-flex min-h-11 min-w-11 items-center justify-center hover:opacity-70"
      >
        {copied ? <FaCheck size={14} aria-hidden="true" /> : <FaRegCopy size={16} aria-hidden="true" />}
      </button>

      <span className="group relative inline-flex min-h-11 items-center pointer-coarse:hidden">
        <button
          type="button"
          aria-label="Astuce de copie"
          aria-describedby={hintId}
          className="inline-flex cursor-help items-center justify-center text-muted hover:text-ink"
        >
          <FaCircleInfo size={14} aria-hidden="true" />
        </button>
        <span
          id={hintId}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden w-[240px] -translate-x-1/2 rounded-[10px] border border-line bg-paper p-3 font-mono text-[12px] leading-snug text-ink group-focus-within:block group-hover:block"
        >
          {HINT}
        </span>
      </span>

      {copied &&
        createPortal(
          <div
            role="status"
            className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-[10px] bg-ink px-4 py-2.5 font-mono text-[12px] text-bg shadow-lg"
          >
            email copié avec succès
          </div>,
          document.body,
        )}
    </>
  );
}
