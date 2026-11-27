"use client";

import { useState, type ReactNode } from "react";
import Card from "./Card";
import { ShelfContext } from "./ShelfContext";

/**
 * Étagère : carte avec un titre, un sous-titre mono à droite, un rail de
 * tranches qui défile horizontalement, puis une planche sous les tranches.
 * Une seule tranche peut être ouverte à la fois.
 */
export default function Shelf({
  title,
  meta,
  children,
}: {
  title: string;
  meta: string;
  children: ReactNode;
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <ShelfContext.Provider value={{ active, setActive }}>
      <Card className="px-6 pt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[17px] font-semibold">{title}</h3>
          <span className="font-mono text-[12px] text-muted">{meta}</span>
        </div>

        <div className="mt-2 flex items-end gap-[3px] overflow-x-auto overscroll-x-contain pt-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {children}
        </div>

        <div aria-hidden="true" className="-mx-6 mt-1 h-2 rounded-full bg-ink/10" />
      </Card>
    </ShelfContext.Provider>
  );
}
