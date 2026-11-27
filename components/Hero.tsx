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
        <div className="flex-[1_1_220px] pb-2">
          <div className="text-[28px] font-semibold tracking-[-0.02em]">Tony Cseresznyak</div>
          <div className="mt-1 text-[15px] text-muted">
            Développeur front-end ·{" "}
            <span className="font-mono text-[13px]">Paris — mobile partout</span>
          </div>
        </div>
      </div>

      <h1 className="mt-10 text-[32px] font-semibold leading-[1.1] tracking-[-0.035em] min-[681px]:text-[44px]">
        Je construis des interfaces nettes, rapides et un peu{" "}
        <span className="relative whitespace-nowrap">
          vivantes
          <svg
            viewBox="0 0 200 16"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -bottom-2 left-[-2%] h-3.5 w-[104%]"
          >
            <path
              d="M3 10C50 3 120 2 197 8"
              fill="none"
              stroke="var(--acc)"
              strokeWidth={5}
              strokeLinecap="round"
            />
          </svg>
        </span>
        .
      </h1>

      <p className="mt-6 max-w-[610px] text-[16px] leading-[1.65] text-muted">
        Développeur full-stack junior, le front est mon terrain de jeu. Deux ans en agence digitale
        chez <strong className="font-medium text-ink">Spider-VO</strong> à enchaîner sites vitrines
        et sites premium animés avec GSAP — et à outiller l&apos;équipe quand ça manquait.
      </p>

      <p className="mt-3 max-w-[610px] text-[16px] leading-[1.65] text-muted">
        Je cherche une alternance pour un{" "}
        <strong className="font-medium text-ink">Master 2 Expert en SI &amp; sécurité</strong> (Cloud
        Campus), sur un poste orienté front.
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
