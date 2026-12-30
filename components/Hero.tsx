import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Button from "./Button";
import CopyEmail from "./CopyEmail";
import Mascot from "./Mascot";
import Note from "./Note";

const EMAIL = "tonycseresznyak@hotmail.com";

export default function Hero() {
  return (
    <section className="sec px-8 pb-11 max-[680px]:px-5 max-[680px]:pb-9">
      <Note side="left" arrow="down" top={120} above>
        c&apos;est moi.
      </Note>

      <div className="-mt-[66px] flex flex-wrap items-end gap-5 max-[680px]:flex-col max-[680px]:items-center max-[680px]:gap-4">
        <Mascot />
        <div className="min-w-0 flex-[1_1_220px] self-start pb-2 max-[680px]:flex-none max-[680px]:w-full max-[680px]:self-start max-[680px]:text-left min-[681px]:pt-[86px]">
          <h1 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.03em]">Tony Cseresznyak</h1>
          <div className="mt-1 text-[16px] text-muted">
            Développeur full-stack orienté front-end · mobile dans toute la France
          </div>
        </div>
      </div>

      <p className="mt-3 text-[20px] max-[680px]:mt-0 font-semibold leading-[1.15] tracking-[-0.03em] min-[681px]:text-[22px]">
        Je conçois des interfaces claires, rapides et agréables à utiliser.
      </p>

      <p className="mt-3 max-w-[610px] text-[16px] leading-[1.65] text-muted">
        Développeur full-stack junior, le front est mon terrain de jeu. J&apos;aime transformer des
        idées en applications web claires, rapides et fiables, avec une attention particulière pour
        l&apos;interface et l&apos;expérience utilisateur.
      </p>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <Button variant="ink" href="/CV_Tony_Cseresznyak_Developpeur_Full_Stack.pdf">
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
        <a
          href="https://github.com/TonyCse"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="inline-flex min-h-11 min-w-11 items-center justify-center hover:opacity-70"
        >
          <FaGithub size={22} aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/tony-cseresznyak/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="inline-flex min-h-11 min-w-11 items-center justify-center hover:opacity-70"
        >
          <FaLinkedin size={22} aria-hidden="true" />
        </a>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-[16px] text-muted">
        <span><span tabIndex={0} className="blur-[5px] transition-[filter] duration-200 hover:blur-none focus:blur-none">{EMAIL.split("@")[0]}</span>{"@" + EMAIL.split("@")[1]}</span>
        <CopyEmail email={EMAIL} />
      </div>
    </section>
  );
}
