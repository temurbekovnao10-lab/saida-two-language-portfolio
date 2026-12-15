import type { CSSProperties } from "react";
import { useI18n } from "@/lib/i18n";

const tilt = (deg: number, delay = 0) =>
  ({ "--tilt": `${deg}deg`, animationDelay: `${delay}s` }) as CSSProperties;

/** Abstract developer-themed artwork: a code window surrounded by floating shapes. */
export function HeroVisual() {
  const { t } = useI18n();
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-sm sm:max-w-md lg:max-w-lg">
      <div className="absolute inset-[12%] animate-glow rounded-full bg-gradient-brand opacity-60 blur-3xl" />

      <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-cyan/30" />
      <div className="absolute inset-[9%] animate-spin-reverse rounded-full border border-electric/30">
        <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-cyan shadow-glow" />
        <span className="absolute -bottom-1 left-1/4 size-2 rounded-full bg-sky" />
      </div>

      {/* Code window */}
      <div
        className="glass absolute inset-x-[8%] top-[22%] animate-float-slow rounded-2xl shadow-glow-blue"
        style={tilt(-3)}
      >
        <div className="flex items-center gap-2 border-b px-4 py-3">
          <span className="size-2.5 rounded-full bg-electric" />
          <span className="size-2.5 rounded-full bg-cyan" />
          <span className="size-2.5 rounded-full bg-sky" />
          <span className="ml-2 truncate font-mono text-[0.7rem] text-muted-foreground">
            saida.js
          </span>
        </div>
        <pre className="overflow-hidden px-4 py-4 font-mono text-[0.68rem] leading-relaxed sm:text-xs">
          <code>
            <span className="text-electric">const</span> <span className="text-sky">saida</span>{" "}
            = {"{"}
            {"\n"}
            {"  "}
            <span className="text-cyan">role</span>:{" "}
            <span className="text-foreground">"{t.hero.codeRole}"</span>,{"\n"}
            {"  "}
            <span className="text-cyan">from</span>:{" "}
            <span className="text-foreground">"{t.hero.codeLocation}"</span>,{"\n"}
            {"  "}
            <span className="text-cyan">loves</span>: [
            {t.hero.codeLoves.map((item, i) => (
              <span key={item}>
                {i > 0 ? ", " : ""}
                <span className="text-foreground">"{item}"</span>
              </span>
            ))}
            ],{"\n"}
            {"};"}
            <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-caret bg-cyan" />
          </code>
        </pre>
      </div>

      {/* Floating chips and shapes */}
      <div
        className="glass absolute left-0 top-[8%] grid size-16 animate-float place-items-center rounded-2xl font-mono text-lg font-medium text-cyan sm:size-20 sm:text-xl"
        style={tilt(-10, 0.4)}
      >
        {"</>"}
      </div>
      <div
        className="absolute right-[2%] top-[6%] grid size-14 animate-float place-items-center rounded-full bg-gradient-brand font-mono text-base font-medium text-primary-foreground shadow-glow sm:size-16"
        style={tilt(8, 1.2)}
      >
        {"{ }"}
      </div>
      <div
        className="glass absolute bottom-[10%] left-[2%] flex animate-float items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-foreground"
        style={tilt(4, 2)}
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        {t.hero.status}
      </div>

      {/* Mini interface card */}
      <div
        className="glass absolute bottom-[4%] right-0 w-36 animate-float space-y-2 rounded-2xl p-3 sm:w-44 sm:p-4"
        style={tilt(6, 0.8)}
      >
        <div className="flex items-center justify-between">
          <span className="h-2 w-12 rounded-full bg-sky/70" />
          <span className="flex h-4 w-8 items-center justify-end rounded-full bg-gradient-brand p-0.5">
            <span className="size-3 rounded-full bg-primary-foreground" />
          </span>
        </div>
        <span className="block h-2 w-full rounded-full bg-muted" />
        <span className="block h-2 w-2/3 rounded-full bg-muted" />
        <span className="block h-7 w-full rounded-lg bg-gradient-brand opacity-90" />
      </div>

      <div
        className="absolute right-[-2%] top-[44%] size-8 animate-float-slow rounded-lg border-2 border-cyan/70"
        style={tilt(20, 1.6)}
      />
      <div
        className="absolute left-[30%] top-0 size-4 animate-float rounded-full bg-sky/80"
        style={tilt(0, 2.4)}
      />
      <div
        className="absolute bottom-0 left-[42%] font-mono text-2xl text-electric animate-float-slow"
        style={tilt(-12, 0.2)}
      >
        #
      </div>
    </div>
  );
}
