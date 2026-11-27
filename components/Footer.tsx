import FooterBuddy from "./footer/FooterBuddy";
import MascotToggle from "./mascot/MascotToggle";

/* L'année est mise en cache au build (Cache Components), sinon Next refuse new Date() au prerender. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();

  return (
    <footer className="relative flex flex-wrap justify-between gap-3 border-t border-line px-8 py-5 font-mono text-[12px] text-muted min-[681px]:pr-[140px] max-[680px]:px-5 max-[680px]:pr-[104px]">
      <FooterBuddy />
      <span>conçu &amp; codé à la main par Tony · {year}</span>
      <span className="w-full text-[11px]">
        mascotte inspirée de{" "}
        <a
          href="https://github.com/adryd325/oneko.js"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:opacity-70"
        >
          oneko.js
        </a>
      </span>
      <MascotToggle />
      <a href="#top" className="inline-flex min-h-11 items-center hover:opacity-70">
        retour en haut ↑
      </a>
    </footer>
  );
}
