import Image from "next/image";
import MascotToggle from "./mascot/MascotToggle";

/* L'année est mise en cache au build (Cache Components), sinon Next refuse new Date() au prerender. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();

  return (
    <footer className="flex flex-wrap justify-between gap-3 border-t border-line px-8 py-5 font-mono text-[12px] text-muted max-[680px]:px-5">
      <span className="inline-flex items-center gap-1.5">
        conçu &amp; codé à la main par Tony
        <Image src="/mascots/head.png" alt="" aria-hidden="true" width={18} height={18} className="inline-block" />· {year}
      </span>
      <a href="#top" className="ml-auto inline-flex min-h-11 items-center hover:opacity-70">
        retour en haut ↑
      </a>
      <div className="flex w-full flex-wrap items-center gap-x-4 text-[11px]">
        <span>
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
      </div>
    </footer>
  );
}
