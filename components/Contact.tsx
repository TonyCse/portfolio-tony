import Image from "next/image";
import Button from "./Button";
import Note from "./Note";

export default function Contact() {
  return (
    <section id="contact" className="sec px-8 py-16 text-center max-[680px]:px-5 max-[680px]:py-9">
      <Note side="right" arrow="up" top={286}>
        Restons en contact
      </Note>

      <Image
        src="/mascots/glasses.gif"
        alt=""
        width={96}
        height={96}
        className="mx-auto block h-24 w-24 object-contain"
      />

      <h2 className="mt-[18px] text-[30px] font-semibold tracking-[-0.03em]">
        Une question, une idée, une offre ?
      </h2>

      <p className="mx-auto mt-2.5 max-w-[440px] text-[16px] leading-[1.6] text-muted">
        Alternance, CDI ou simple question : le message arrive directement, on en parle.
      </p>

      <div className="mt-[26px] flex flex-wrap justify-center gap-2.5">
        <Button variant="ink" href="mailto:tonycseresznyak@hotmail.com">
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
            <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
          </svg>
          M&apos;écrire
        </Button>
        <Button href="https://www.linkedin.com/in/tony-cseresznyak/" external ariaLabel="LinkedIn, nouvel onglet">
          LinkedIn <span aria-hidden="true">↗</span>
        </Button>
        <Button href="https://github.com/TonyCse" external ariaLabel="GitHub, nouvel onglet">
          GitHub <span aria-hidden="true">↗</span>
        </Button>
      </div>
    </section>
  );
}
