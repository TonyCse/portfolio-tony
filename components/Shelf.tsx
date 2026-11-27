import type { ReactNode } from "react";
import Card from "./Card";

/**
 * Étagère : carte avec un titre, un sous-titre mono à droite, une rangée
 * d'objets défilant horizontalement, puis une planche pleine largeur.
 */
export default function Shelf({
  title,
  meta,
  rowGap,
  children,
}: {
  title: string;
  meta: string;
  /** Espacement entre les objets, par exemple « gap-[5px] ». */
  rowGap: string;
  children: ReactNode;
}) {
  return (
    <Card className="px-6 pt-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[17px] font-semibold">{title}</h3>
        <span className="font-mono text-[12px] text-muted">{meta}</span>
      </div>

      <div className={`mt-[22px] flex items-end overflow-x-auto px-1.5 ${rowGap}`}>{children}</div>

      <div aria-hidden="true" className="-mx-6 h-2 rounded-[2px] bg-ink" />
    </Card>
  );
}
