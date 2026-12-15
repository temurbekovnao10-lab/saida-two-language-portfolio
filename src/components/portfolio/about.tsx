import { Compass, GraduationCap, MapPin, Sparkles, Target } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function About() {
  const { t } = useI18n();
  const facts = [
    { icon: Sparkles, label: t.about.facts.age, value: t.about.facts.ageValue },
    { icon: MapPin, label: t.about.facts.location, value: t.about.facts.locationValue },
    { icon: GraduationCap, label: t.about.facts.education, value: t.about.facts.educationValue },
    { icon: Compass, label: t.about.facts.focus, value: t.about.facts.focusValue },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="absolute -left-6 -top-6 size-28 rounded-3xl border border-cyan/40"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -right-4 size-40 rounded-full bg-gradient-brand opacity-30 blur-3xl"
          />
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <div
                aria-hidden="true"
                className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-brand font-display text-xl font-extrabold text-primary-foreground shadow-glow"
              >
                SO
              </div>
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold">Saida Otanazarova</p>
                <p className="text-sm text-cyan">{t.hero.title}</p>
              </div>
            </div>
            <dl className="mt-7 space-y-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border bg-navy/40 px-4 py-3 transition-colors duration-300 hover:border-cyan/50"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-gradient-soft text-cyan">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div>
          <SectionHeading index="01" eyebrow={t.about.eyebrow} title={t.about.title} />
          <Reveal delay={120} className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </Reveal>
          <Reveal delay={220} className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-soft p-5 sm:p-6">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                  <Target className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan">
                    {t.about.goalLabel}
                  </p>
                  <p className="mt-1 text-base font-medium text-foreground sm:text-lg">
                    {t.about.goal}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
