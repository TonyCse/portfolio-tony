"use client";

import { useContext, useId, type CSSProperties, type ReactNode } from "react";
import { ShelfContext } from "./ShelfContext";

type ShelfBookProps = {
  /** Hauteur de la tranche, en px. */
  height: number;
  /** Largeur de la tranche fermée, en px. */
  width: number;
  /** Largeur de la couverture ouverte, en px. */
  coverWidth: number;
  /** Nom accessible du livre ou du jeu. */
  label: string;
  /** Contenu de la tranche (fermée). */
  spine: ReactNode;
  /** Contenu de la couverture (ouverte). */
  cover: ReactNode;
  /** Style extérieur, par exemple l'inclinaison d'un objet penché. */
  style?: CSSProperties;
};

/* Tranche d'étagère : survol = elle remonte (souris), clic = la couverture s'ouvre. */
export default function ShelfBook({ height, width, coverWidth, label, spine, cover, style }: ShelfBookProps) {
  const id = useId();
  const { active, setActive } = useContext(ShelfContext);
  const open = active === id;

  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={open}
      onClick={() => setActive(open ? null : id)}
      className="relative shrink-0 cursor-pointer transition-[width] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
      style={{ height, width: open ? coverWidth : width, zIndex: open ? 2 : undefined, ...style }}
    >
      <span
        className={`absolute inset-0 block transition-transform duration-200 ease-out motion-reduce:transition-none ${
          open ? "" : "hover:-translate-y-2.5"
        }`}
      >
        <span
          className={`absolute inset-0 block transition-opacity duration-200 motion-reduce:transition-none ${
            open ? "opacity-0 -translate-x-2" : "opacity-100"
          }`}
        >
          {spine}
        </span>
        <span
          className={`absolute left-0 top-0 bottom-0 block transition-opacity duration-300 motion-reduce:transition-none ${
            open ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          style={{ width: coverWidth, boxShadow: open ? "0 10px 24px -6px rgba(0,0,0,0.25)" : undefined }}
        >
          {cover}
        </span>
      </span>
    </button>
  );
}
