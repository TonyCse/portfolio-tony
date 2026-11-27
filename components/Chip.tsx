import type { ReactNode } from "react";

/** Petite étiquette mono : technologies, statuts, catégories. */
export default function Chip({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[7px] border border-line bg-paper px-2.5 py-[7px] font-mono text-[12px] leading-none text-ink ${className}`}
    >
      {children}
    </span>
  );
}
