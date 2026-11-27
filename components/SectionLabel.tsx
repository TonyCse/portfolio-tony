import type { ReactNode } from "react";

/** Intitulé de section, par exemple « projets / 05 » (titre h2 de la section). */
export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 font-mono text-[13px] font-medium lowercase text-muted">
      <span aria-hidden="true" className="size-[7px] bg-muted" />
      <span>{children}</span>
    </h2>
  );
}
