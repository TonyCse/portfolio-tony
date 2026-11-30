"use client";

import Image from "next/image";
import { useRef } from "react";

/* Miniature cliquable : ouvre la capture en grand dans une fenêtre modale (<dialog>).
   Animation d'ouverture et de fermeture en classes Tailwind (starting: pour l'entrée, open: et backdrop: pour l'état).
   Clair ou sombre selon le thème. Échap, clic hors de l'image ou « fermer » pour sortir. */

const DIALOG =
  "m-auto w-[min(94vw,1100px)] max-w-none bg-transparent p-0 " +
  "opacity-0 translate-y-3 scale-[0.97] " +
  "transition-[opacity,transform,display,overlay] duration-300 ease-out transition-discrete " +
  "open:opacity-100 open:translate-y-0 open:scale-100 " +
  "starting:open:opacity-0 starting:open:translate-y-3 starting:open:scale-[0.97] " +
  "backdrop:bg-black/0 backdrop:transition-[background-color,display,overlay] backdrop:duration-300 backdrop:transition-discrete " +
  "open:backdrop:bg-black/70 starting:open:backdrop:bg-black/0";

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
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-line bg-paper">
          <Image src={`${thumb}-light.webp`} alt={alt} fill sizes="94vw" className="thumb-light object-contain" />
          <Image src={`${thumb}-dark.webp`} alt={alt} fill sizes="94vw" className="thumb-dark object-contain" />
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="mt-3 ml-auto block font-mono text-[12px] text-muted underline underline-offset-4 hover:text-ink"
        >
          fermer
        </button>
      </dialog>
    </>
  );
}
