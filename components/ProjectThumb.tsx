"use client";

import Image from "next/image";
import { useRef } from "react";

/* Miniature cliquable : ouvre la capture en grand dans une fenêtre modale (<dialog>).
   Ouverture et fermeture animées en classes Tailwind (starting: pour l'entrée, open: et backdrop: pour l'état).
   Clair ou sombre selon le thème. Échap, clic hors de l'image ou croix pour sortir. */

const DIALOG =
  "m-auto w-[min(94vw,1100px)] max-w-none bg-transparent p-0 " +
  "opacity-0 translate-y-4 scale-[0.98] " +
  "transition-[opacity,transform,display,overlay] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] transition-discrete " +
  "open:opacity-100 open:translate-y-0 open:scale-100 " +
  "starting:open:opacity-0 starting:open:translate-y-4 starting:open:scale-[0.98] " +
  "backdrop:bg-black/0 backdrop:transition-[background-color,display,overlay] backdrop:duration-[450ms] backdrop:ease-out backdrop:transition-discrete " +
  "open:backdrop:bg-black/75 starting:open:backdrop:bg-black/0";

export default function ProjectThumb({ thumb, title }: { thumb: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const alt = `Capture de ${title}`;

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Agrandir la capture de ${title}`}
        className="absolute inset-0 block size-full cursor-zoom-in"
      >
        <Image
          src={`${thumb}-light.webp`}
          alt=""
          fill
          sizes="(min-width: 760px) 720px, 100vw"
          className="thumb-light object-cover"
        />
        <Image
          src={`${thumb}-dark.webp`}
          alt=""
          fill
          sizes="(min-width: 760px) 720px, 100vw"
          className="thumb-dark object-cover"
        />
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        className={DIALOG}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="relative">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-line bg-paper">
            <Image src={`${thumb}-light.webp`} alt={alt} fill sizes="94vw" className="thumb-light object-contain" />
            <Image src={`${thumb}-dark.webp`} alt={alt} fill sizes="94vw" className="thumb-dark object-contain" />
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Fermer"
            className="absolute -top-10 right-0 inline-flex size-8 items-center justify-center text-white/80 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  );
}
