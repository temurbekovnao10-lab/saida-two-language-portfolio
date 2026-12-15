import { GraduationCap, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Education() {
  const { t } = useI18n();
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="04" eyebrow={t.education.eyebrow} title={t.education.title} />

        <ol className="relative mt-12 max-w-3xl pl-10 sm:pl-14">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-0.5 rounded-full bg-linear-to-b from-cyan via-electric to-transparent shadow-glow sm:left-5"
          />
          <li className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-10 top-7 grid size-7 place-items-center sm:-left-14 sm:ml-1.5"
            >
              <span className="absolute size-7 animate-ping rounded-full bg-cyan/40" />
              <span className="relative size-4 rounded-full border-2 border-navy bg-cyan shadow-glow" />
            </span>
            <Reveal>
              <article className="glass rounded-3xl p-6 transition-all duration-300 hover:border-cyan/50 hover:shadow-glow sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
                    <GraduationCap className="size-6" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-gradient-soft px-3 py-1 font-mono text-xs text-cyan">
                    <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
                    {t.education.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold sm:text-2xl">{t.education.school}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-sky">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  {t.education.location}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {t.education.description}
                </p>
              </article>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}
