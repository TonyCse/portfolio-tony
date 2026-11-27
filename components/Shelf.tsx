"use client";

import { useState, type ReactNode } from "react";
import Card from "./Card";
import ShelfBuddy from "./ShelfBuddy";
import { ShelfContext } from "./ShelfContext";

/**
 * Étagère : une carte avec un titre et plusieurs rangées (vidéothèque, mangathèque).
 * Une seule tranche peut être ouverte à la fois sur toute la carte.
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
      <div className="relative flex h-full flex-col">
        <Card className="px-6 pt-7 pb-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[17px] font-semibold">{title}</h3>
            <span className="font-mono text-[12px] text-muted">{meta}</span>
          </div>
          {children}
        </Card>
        <ShelfBuddy />
      </div>
    </ShelfContext.Provider>
  );
}

/** Une rangée de tranches : rail qui défile, planche. */
export function ShelfRow({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5">
      <div className="mt-2 flex items-end gap-[3px] overflow-x-auto overscroll-x-contain pt-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
      <div aria-hidden="true" className="-mx-6 mt-1 h-2 rounded-full bg-ink/10" />
    </div>
  );
}
