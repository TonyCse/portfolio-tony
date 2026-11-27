import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  /** `ink` : fond encre, texte fond. `default` : fond paper, bordure line. */
  variant?: "ink" | "default";
  href?: string;
  /** Lien vers un site externe : nouvel onglet. */
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
};

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-[18px] text-[14px] font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acc";

const VARIANTS = {
  ink: "bg-ink text-bg hover:opacity-90",
  default: "border border-line bg-paper text-ink hover:border-muted",
} as const;

/** Bouton (ou lien si `href` est fourni). Zone cliquable de 44px minimum. */
export default function Button({
  children,
  variant = "default",
  href,
  external = false,
  type = "button",
  onClick,
  ariaLabel,
  className = "",
}: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
