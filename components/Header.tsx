import HeaderLogo from "./HeaderLogo";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="relative flex flex-nowrap items-center justify-between gap-4 border-b border-line px-8 py-4 max-[680px]:gap-2 max-[680px]:px-5">
      <a href="#top" className="flex items-center gap-2.5 text-[15px] font-semibold hover:opacity-70">
        <HeaderLogo />
        <span className="max-[680px]:hidden">tony</span>
        <span className="font-mono text-[13px] font-normal text-muted max-[680px]:hidden">/ portfolio</span>
      </a>

      <nav className="flex flex-nowrap items-center gap-0.5 whitespace-nowrap text-[14px] max-[680px]:gap-0 max-[680px]:text-[13px]">
        <a href="#projets" className="px-2.5 py-3 hover:opacity-70 max-[680px]:px-1.5">Projets</a>
        <a href="#parcours" className="px-2.5 py-3 hover:opacity-70 max-[680px]:px-1.5">Parcours</a>
        <a href="#contact" className="px-2.5 py-3 hover:opacity-70 max-[680px]:px-1.5">Contact</a>
        <ThemeToggle />
      </nav>

    </header>
  );
}
