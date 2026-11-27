import Image from "next/image";
import Note from "./Note";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="relative flex flex-wrap items-center justify-between gap-4 border-b border-line px-8 py-4">
      <a href="#top" className="flex items-center gap-2.5 text-[15px] font-semibold hover:opacity-70">
        <span className="group relative flex h-9 w-9 shrink-0 items-end justify-center">
          <Image
            src="/mascot-neutral.png"
            alt=""
            width={36}
            height={33}
            className="block group-hover:hidden"
          />
          <Image
            src="/mascot-wow.png"
            alt=""
            width={36}
            height={36}
            className="hidden group-hover:block"
          />
        </span>
        <span>tony</span>
        <span className="font-mono text-[13px] font-normal text-muted">/ portfolio</span>
      </a>

      <nav className="flex items-center gap-0.5 text-[14px]">
        <a href="#projets" className="px-2.5 py-3 hover:opacity-70">Projets</a>
        <a href="#parcours" className="px-2.5 py-3 hover:opacity-70">Parcours</a>
        <a href="#contact" className="px-2.5 py-3 hover:opacity-70">Contact</a>
        <ThemeToggle />
      </nav>

      <Note side="right" arrow="curl" top={22} hideOnSmall>
        clique !
      </Note>
    </header>
  );
}
