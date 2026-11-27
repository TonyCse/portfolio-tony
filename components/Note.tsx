import type { CSSProperties, ReactNode } from "react";

type NoteProps = {
  side: "left" | "right";
  arrow: "down" | "up" | "curl";
  top: number;
  inset?: boolean;
  /** Masque la note en dessous de 1260px (ex. « clique ! »). */
  hideOnSmall?: boolean;
  children: ReactNode;
};

const ARROWS = {
  down: {
    viewBox: "0 0 84 46",
    width: 84,
    height: 46,
    paths: ["M80 6C58 2 24 10 12 36", "M7 24L12 36L23 30"],
  },
  up: {
    viewBox: "0 0 84 46",
    width: 84,
    height: 46,
    paths: ["M80 40C60 44 26 36 12 12", "M9 25L12 12L24 17"],
  },
  curl: {
    viewBox: "0 0 76 36",
    width: 76,
    height: 36,
    paths: [
      "M72 22C60 32 44 28 46 17C48 7 61 11 55 21C48 32 24 31 6 16",
      "M6 16L18 15M6 16L9 28",
    ],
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
      strokeWidth={2}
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
  children,
}: NoteProps) {
  const isLeft = side === "left";
  const classes = [
    "note",
    isLeft ? "note-left" : "note-right",
    inset ? "note-inset" : "",
    hideOnSmall ? "note-hide-small" : "",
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
