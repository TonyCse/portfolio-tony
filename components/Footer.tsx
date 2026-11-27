import RedrawButton from "./redraw/RedrawButton";

/* L'année est mise en cache au build (Cache Components), sinon Next refuse new Date() au prerender. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();

  return (
    <footer className="flex flex-wrap justify-between gap-3 border-t border-line px-8 py-5 font-mono text-[12px] text-muted max-[680px]:px-5">
      <span>conçu &amp; codé à la main par Tony · {year}</span>
      <RedrawButton variant="link" />
      <a href="#top" className="inline-flex min-h-11 items-center hover:opacity-70">
        retour en haut ↑
      </a>
    </footer>
  );
}
