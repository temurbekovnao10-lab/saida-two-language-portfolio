import { ArrowUpRight, Code2, Rocket } from "lucide-react";
import { LINKS, useI18n } from "@/lib/i18n";
import { projects, type Project } from "@/lib/projects";
import { BrandIcon } from "./brand-icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/** Reusable card: add entries to src/lib/projects.ts and they render here. */
export function ProjectCard({ project }: { project: Project }) {
  const { t, lang } = useI18n();
  return (
    <article className="group glass flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/50 hover:shadow-glow">
      <div className="relative aspect-video overflow-hidden bg-gradient-soft">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title[lang]}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-items-center text-cyan">
            <Code2 className="size-10" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{project.title[lang]}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{project.description[lang]}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border px-3 py-1 font-mono text-xs text-sky">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan hover:underline"
            >
              {t.projects.live}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground hover:text-cyan"
            >
              {t.projects.code}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function EmptyState() {
  const { t } = useI18n();
  return (
    <Reveal className="mt-12">
      <div className="relative overflow-hidden rounded-3xl border border-dashed border-cyan/40 bg-navy/30 px-6 py-14 text-center sm:px-10 sm:py-20">
        <div aria-hidden="true" className="grid-pattern absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-10 size-56 -translate-x-1/2 animate-glow rounded-full bg-gradient-brand opacity-30 blur-3xl"
        />

        <div aria-hidden="true" className="relative mx-auto h-36 w-64 sm:w-72">
          <div
            className="glass absolute left-0 top-6 h-24 w-40 animate-float-slow rounded-2xl p-3"
            style={{ ["--tilt" as string]: "-8deg" }}
          >
            <span className="block h-2 w-10 rounded-full bg-sky/70" />
            <span className="mt-3 block h-2 w-full rounded-full bg-muted" />
            <span className="mt-2 block h-2 w-3/4 rounded-full bg-muted" />
            <span className="mt-2 block h-2 w-1/2 rounded-full bg-cyan/60" />
          </div>
          <div
            className="glass absolute right-0 top-0 h-24 w-40 animate-float rounded-2xl p-3"
            style={{ ["--tilt" as string]: "7deg", animationDelay: "1s" }}
          >
            <span className="block font-mono text-xs text-cyan">{"<coming-soon />"}</span>
            <span className="mt-3 block h-2 w-full rounded-full bg-muted" />
            <span className="mt-2 block h-2 w-2/3 rounded-full bg-electric/60" />
          </div>
          <div className="absolute bottom-0 left-1/2 grid size-16 -translate-x-1/2 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
            <Rocket className="size-7" />
          </div>
        </div>

        <h3 className="relative mt-8 text-2xl font-bold sm:text-3xl">
          <span className="text-gradient">{t.projects.emptyTitle}</span>
        </h3>
        <p className="relative mx-auto mt-3 max-w-md text-muted-foreground">
          {t.projects.emptyText}
        </p>
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="glass relative mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
        >
          <BrandIcon name="github" className="size-4" />
          {t.projects.emptyCta}
          <span className="sr-only">({t.contact.newTab})</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const { t } = useI18n();
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="03" eyebrow={t.projects.eyebrow} title={t.projects.title} />
        {projects.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <li key={project.title.en}>
                <Reveal delay={i * 90} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
