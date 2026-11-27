import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import Card from "./Card";
import Chip from "./Chip";
import Note from "./Note";
import SectionLabel from "./SectionLabel";

const STATUS_DOT: Record<Project["status"], string> = {
  "en ligne": "bg-ok",
  "en cours": "bg-wip",
  "outil interne": "bg-muted",
};

/** Capture si elle existe dans public/projects/, sinon placeholder hachuré. */
function hasCapture(slug: string) {
  return existsSync(path.join(process.cwd(), "public", "projects", `${slug}.webp`));
}

function Thumb({ project, featured }: { project: Project; featured: boolean }) {
  const ratio = featured ? "aspect-[21/8]" : "aspect-[16/10]";
  const src = `/projects/${project.slug}.webp`;

  return (
    <div className={`relative ${ratio} border-b border-line`}>
      {project.video ? (
        <video
          src={project.video}
          aria-label={`Présentation de ${project.title}`}
          className="absolute inset-0 size-full object-cover"
          controls
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
        />
      ) : hasCapture(project.slug) ? (
        <Image src={src} alt={`Capture de ${project.title}`} fill sizes="(min-width: 760px) 720px, 100vw" className="object-cover" />
      ) : (
        <div className="hatch flex size-full items-center justify-center font-mono text-[12px] text-muted">
          [ capture {project.title} ]
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const featured = Boolean(project.featured);
  return (
    <Card>
      <Thumb project={project} featured={featured} />
      <div className={`flex flex-1 flex-col gap-3 ${featured ? "p-5" : "p-[18px]"}`}>
        <div className="flex items-center justify-between gap-3">
          <h3 className={`font-semibold ${featured ? "text-[19px]" : "text-[17px]"}`}>{project.title}</h3>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <span aria-hidden="true" className={`size-[7px] rounded-full ${STATUS_DOT[project.status]}`} />
            {project.status}
          </span>
        </div>

        <p className={`leading-[1.55] text-muted ${featured ? "max-w-[560px] text-[14.5px]" : "text-[14px]"}`}>
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.chips.map((chip) => (
            <Chip key={chip}>{chip}</Chip>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-4 font-mono text-[12px]">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center hover:opacity-70"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

export default function Projects() {
  const [featured, ...others] = projects;

  return (
    <section id="projets" className="sec px-8 py-12 max-[680px]:px-5 max-[680px]:py-9">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <SectionLabel>projets</SectionLabel>
        <a href="#" className="py-3 font-mono text-[13px] text-muted hover:opacity-70">
          tout voir →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[681px]:grid-cols-2">
        {featured && (
          <div className="relative col-span-full">
            <Note side="right" arrow="down" top={60} inset>
              mon petit dernier.
            </Note>
            <ProjectCard project={featured} />
          </div>
        )}
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
