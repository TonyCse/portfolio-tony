import Button from "./Button";
import CopyEmail from "./CopyEmail";
import Mascot from "./Mascot";
import Note from "./Note";

const EMAIL = "tonycseresznyak@hotmail.com";

export default function Hero() {
  return (
    <section className="sec px-8 pb-11 max-[680px]:px-5 max-[680px]:pb-9">
      <Note side="left" arrow="down" top={20} above>
        c&apos;est moi.
      </Note>

      <div className="-mt-[66px] flex flex-wrap items-end gap-5">
        <Mascot />
        <div className="flex-[1_1_220px] self-start pb-2 min-[681px]:pt-[86px]">
          <div className="text-[40px] font-semibold leading-[1.05] tracking-[-0.03em]">Tony Cseresznyak</div>
          <div className="mt-1 text-[15px] text-muted">
            Développeur front-end ·{" "}
            <span className="font-mono text-[13px]">Paris — mobile dans toute la France</span>
          </div>
        </div>
      </div>

      <h1 className="mt-10 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] min-[681px]:text-[32px]">
        Je construis des interfaces nettes, rapides et un peu{" "}
        <span className="whitespace-nowrap">vivantes</span>
        .
      </h1>

      <p className="mt-6 max-w-[610px] text-[16px] leading-[1.65] text-muted">
        Développeur full-stack junior, le front est mon terrain de jeu. J&apos;aime transformer des
        idées en applications web claires, rapides et fiables, avec une attention particulière pour
        l&apos;interface et l&apos;expérience utilisateur.
      </p>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <Button variant="ink" href="/cv-tony-cseresznyak.pdf">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
          </svg>
          Mon CV
        </Button>
        <Button href="#projets">Voir les projets</Button>
        <Button href="#contact">Me contacter</Button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[13px] text-muted">
        <span>{EMAIL}</span>
        <CopyEmail email={EMAIL} />
      </div>
    </section>
  );
}
