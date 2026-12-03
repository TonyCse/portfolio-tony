import type { CSSProperties, ReactNode } from "react";

type NoteProps = {
  side: "left" | "right";
  arrow: "down" | "up" | "curl";
  top: number;
  inset?: boolean;
  /** Masque la note en dessous de 1260px (ex. « clique ! »). */
  hideOnSmall?: boolean;
  /** Passe la note au-dessus des éléments voisins en dessous de 1260px. */
  above?: boolean;
  children: ReactNode;
};

const ARROWS = {
  down: {
    viewBox: "0 0 84 46",
    width: 60,
    height: 33,
    paths: ["M72 6C80 30 56 46 12 36", "M26 31L12 36L17 48"],
  },
  up: {
    viewBox: "0 0 84 46",
    width: 60,
    height: 33,
    paths: ["M76 36C62 6 28 0 8 22", "M22 24L8 22L12 8"],
  },
  curl: {
    viewBox: "0 0 76 36",
    width: 54,
    height: 26,
    paths: ["M70 8C46 34 18 34 6 16", "M20 14L6 16L10 30"],
  },
} as const;

function Arrow({
  kind,
  flip,
}: {
  kind: NoteProps["arrow"];
  flip: boolean;
}) {
  const a = ARROWS[kind];
  return (
    <svg
      aria-hidden="true"
      className={`note-arrow${flip ? " note-arrow-left" : ""}`}
      viewBox={a.viewBox}
      width={a.width}
      height={a.height}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {a.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/**
 * Texte manuscrit annoté, placé dans la marge (≥ 1260px) avec une flèche
 * dessinée qui pointe vers l'élément commenté. Sous 1260px, il passe au-dessus.
 */
export default function Note({
  side,
  arrow,
  top,
  inset = false,
  hideOnSmall = false,
  above = false,
  children,
}: NoteProps) {
  const isLeft = side === "left";
  const classes = [
    "note",
    isLeft ? "note-left" : "note-right",
    inset ? "note-inset" : "",
    hideOnSmall ? "note-hide-small" : "",
    above ? "note-above" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const style = { "--note-top": `${top}px` } as CSSProperties;

  if (arrow === "up") {
    return (
      <p className={classes} style={style}>
        <Arrow kind={arrow} flip={isLeft} />
        {children}
      </p>
    );
  }

  if (arrow === "curl") {
    return (
      <p className={`${classes} note-curl`} style={style}>
        <Arrow kind={arrow} flip={isLeft} />
        <span>{children}</span>
      </p>
    );
  }

  return (
    <p className={classes} style={style}>
      {children}
      <Arrow kind={arrow} flip={isLeft} />
    </p>
  );
}
