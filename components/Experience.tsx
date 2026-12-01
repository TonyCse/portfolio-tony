import Image from "next/image";
import { education, jobs, type Segment } from "@/data/experience";
import Note from "./Note";
import SectionLabel from "./SectionLabel";

function Segments({ parts }: { parts: Segment[] }) {
  return (
    <>
      {parts.map((part, i) => {
        if (typeof part === "string") return <span key={i}>{part}</span>;
        if ("strong" in part)
          return (
            <strong key={i} className="font-medium text-ink">
              {part.strong}
            </strong>
          );
        return (
          <a
            key={i}
            href={part.href}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline underline-offset-2 transition-opacity hover:opacity-70"
          >
            {part.link}
          </a>
        );
      })}
    </>
  );
}

export default function Experience() {
  return (
    <section id="parcours" className="sec px-8 py-12 max-[680px]:px-5 max-[680px]:py-9">
      <div className="mb-6">
        <SectionLabel>parcours</SectionLabel>
      </div>

      <div className="flex flex-col gap-[30px]">
        {jobs.map((job) => (
          <div key={job.company} className="relative grid grid-cols-[46px_1fr] gap-4">
            <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-line bg-paper font-mono text-[12px] font-medium">
              {job.logo ? (
                <Image
                  src={job.logo}
                  alt={job.company}
                  fill
                  sizes="44px"
                  className={`object-contain p-1.5${job.invertLogo ? " logo-invert" : ""}`}
                />
              ) : (
                job.initials
              )}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap justify-between gap-3">
                <h3 className="text-[16px] font-semibold">
                  {job.title}
                  {job.suffix && <span className="font-normal text-muted"> {job.suffix}</span>}
                </h3>
                <div className="pt-[3px] font-mono text-[12px] text-muted">{job.dates}</div>
              </div>

              <div className="mt-0.5 text-[14px] text-muted">
                {job.company}
                {job.sector && <> · {job.sector}</>}
              </div>

              {job.bullets && (
                <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-[18px] text-[14.5px] leading-[1.6] text-muted">
                  {job.bullets.map((bullet, i) => (
                    <li key={i}>
                      <Segments parts={bullet} />
                    </li>
                  ))}
                </ul>
              )}

              {job.paragraph && (
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">
                  <Segments parts={job.paragraph} />
                </p>
              )}
            </div>

            {job.note && (
              <Note side="left" arrow="down" top={-6} inset>
                {job.note}
              </Note>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 mb-6">
        <SectionLabel>formation</SectionLabel>
      </div>

      <div className="flex flex-col gap-[30px]">
        {education.map((item) => (
          <div key={item.title} className="grid grid-cols-[46px_1fr] gap-4">
            <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-line bg-paper font-mono text-[12px] font-medium">
              {item.logo && (
                <Image
                  src={item.logo}
                  alt=""
                  fill
                  sizes="44px"
                  className={`object-contain p-1.5${item.invertLogo ? " logo-invert" : ""}`}
                />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap justify-between gap-3">
                <h3 className="text-[16px] font-semibold">{item.title}</h3>
                <div className="pt-[3px] font-mono text-[12px] text-muted">{item.dates}</div>
              </div>
              <div className="mt-0.5 text-[14px] text-muted">{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
