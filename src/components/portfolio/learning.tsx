import { Lightbulb, Repeat, TrendingUp } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

const STEP_ICONS = [Lightbulb, Repeat, TrendingUp];

export function Learning() {
  const { t } = useI18n();
  return (
    <section id="learning" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan/30 bg-gradient-soft p-7 sm:p-12 lg:p-16">
            <div aria-hidden="true" className="grid-pattern absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 size-80 animate-spin-slow rounded-full border border-dashed border-cyan/30"
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 size-52 animate-glow rounded-full bg-gradient-brand opacity-30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-6 right-[42%] hidden size-10 lg:block animate-float rounded-2xl border-2 border-electric/50"
              style={{ ["--tilt" as string]: "18deg" }}
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
                  {t.learning.eyebrow}
                </p>
                <h2 className="mt-4 text-3xl font-extrabold text-balance sm:text-4xl lg:text-5xl">
                  <span className="text-gradient">{t.learning.title}</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {t.learning.description}
                </p>
              </div>

              <ol className="relative space-y-4">
                {t.learning.steps.map((step, i) => {
                  const Icon = STEP_ICONS[i] ?? Lightbulb;
                  return (
                    <li
                      key={step}
                      className="glass grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 hover:translate-x-1 hover:border-cyan/50"
                      style={{ marginLeft: `${i * 1.25}rem` }}
                    >
                      <span className="grid size-10 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-lg font-semibold">{step}</span>
                      <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
                        0{i + 1}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
