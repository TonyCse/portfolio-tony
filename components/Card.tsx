import type { ReactNode } from "react";

/** Cadre de carte : fond paper, bordure line, rayon 14px. Le contenu gère son padding. */
export default function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-paper ${className}`}
    >
      {children}
    </div>
  );
}
