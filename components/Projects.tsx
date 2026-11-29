import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import Card from "./Card";
import Chip from "./Chip";
import Note from "./Note";
import ProjectsView from "./ProjectsView";
import SectionLabel from "./SectionLabel";

const STATUS_DOT: Record<Project["status"], string> = {
  "en ligne": "bg-ok",
  "en cours": "bg-wip",
  "en local": "bg-muted",
  "outil interne": "bg-muted",
};

/* Miniature : vidéo, sinon image claire/sombre selon le thème (classes .thumb-light / .thumb-dark, voir globals.css),
   sinon placeholder hachuré. */
function Thumb({ project, featured }: { project: Project; featured: boolean }) {
  const ratio = featured ? "aspect-[21/8]" : "aspect-[16/10]";
  const alt = `Capture de ${project.title}`;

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
      ) : project.thumb ? (
        <>
          <Image
            src={`${project.thumb}-light.webp`}
            alt={alt}
            fill
            sizes="(min-width: 760px) 720px, 100vw"
            className="thumb-light object-cover"
          />
          <Image
            src={`${project.thumb}-dark.webp`}
            alt={alt}
            fill
            sizes="(min-width: 760px) 720px, 100vw"
            className="thumb-dark object-cover"
          />
        </>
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

function ProjectRow({ project }: { project: Project }) {
  return (
    <li
      data-cats={project.categories.join(" ")}
      className="flex flex-col gap-3 border-t border-line py-4 first:border-t-0 min-[681px]:flex-row min-[681px]:items-start min-[681px]:gap-6"
    >
      <div className="flex w-full shrink-0 flex-col gap-2.5 min-[681px]:w-[220px]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-semibold">{project.title}</h3>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <span aria-hidden="true" className={`size-[7px] rounded-full ${STATUS_DOT[project.status]}`} />
            {project.status}
          </span>
        </div>
        <div className="overflow-hidden rounded-[8px] border border-line">
          <Thumb project={project} featured={false} />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <p className="text-[14px] leading-[1.55] text-muted">{project.description}</p>
        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-x-4 font-mono text-[12px]">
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
    </li>
  );
}

export default function Projects() {
  const [featured, ...others] = projects;

  const cards = (
    <div className="grid grid-cols-1 gap-4 min-[681px]:grid-cols-2">
      {featured && (
        <div data-cats={featured.categories.join(" ")} className="relative col-span-full">
          <Note side="right" arrow="down" top={60} inset>
            mon petit dernier.
          </Note>
          <ProjectCard project={featured} />
        </div>
      )}
      {others.map((project) => (
        <div key={project.slug} data-cats={project.categories.join(" ")} className="flex">
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );

  const list = (
    <ul className="flex flex-col">
      {projects.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
    </ul>
  );

  return (
    <section id="projets" className="sec px-8 py-12 max-[680px]:px-5 max-[680px]:py-9">
      <ProjectsView header={<SectionLabel>projets</SectionLabel>} cards={cards} list={list} />
    </section>
  );
}
