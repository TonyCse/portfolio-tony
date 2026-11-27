/**
 * Séparateur entre sections : trait pointillé posé sur les bordures de la
 * colonne, avec un « + » en mono à chaque extrémité.
 */
export default function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative my-0 h-px w-full border-t border-dashed border-line">
      <span className="absolute -left-px top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[13px] leading-none text-muted">
        +
      </span>
      <span className="absolute -right-px top-1/2 translate-x-1/2 -translate-y-1/2 font-mono text-[13px] leading-none text-muted">
        +
      </span>
    </div>
  );
}
