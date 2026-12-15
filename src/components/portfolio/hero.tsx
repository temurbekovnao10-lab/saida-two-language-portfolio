import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Pause, Play, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { HeroVisual } from "./hero-visual";

function Typewriter({ words }: { words: string[] }) {
  const { t } = useI18n();
  // Starts paused with the first word shown in full; plays after mount unless
  // the visitor prefers reduced motion.
  const [playing, setPlaying] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [chars, setChars] = useState(Number.MAX_SAFE_INTEGER);
  const [deleting, setDeleting] = useState(false);

  const word = words[wordIndex % words.length] ?? "";
  const shown = Math.min(chars, word.length);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let delay = 85;
    let step: () => void;
    if (!deleting && shown < word.length) {
      step = () => setChars(shown + 1);
    } else if (!deleting) {
      delay = 1700;
      step = () => setDeleting(true);
    } else if (shown > 0) {
      delay = 40;
      step = () => setChars(shown - 1);
    } else {
      delay = 300;
      step = () => {
        setDeleting(false);
        setChars(0);
        setWordIndex((i) => (i + 1) % words.length);
      };
    }
    const id = window.setTimeout(step, delay);
    return () => window.clearTimeout(id);
  }, [playing, deleting, shown, word, words.length]);

  return (
    <div className="mt-5 flex items-center gap-3">
      <p className="flex min-h-9 items-center font-mono text-base text-cyan sm:text-lg">
        <span className="mr-2 text-muted-foreground">{">"}</span>
        <span className="sr-only">{words.join(", ")}</span>
        <span aria-hidden="true">{word.slice(0, shown)}</span>
        <span aria-hidden="true" className="ml-0.5 inline-block h-5 w-0.5 animate-caret bg-cyan" />
      </p>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-label={playing ? t.hero.pause : t.hero.play}
        title={playing ? t.hero.pause : t.hero.play}
        className="grid size-8 shrink-0 place-items-center rounded-full border text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
      >
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
    </div>
  );
}

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <p className="inline-flex items-center gap-3 rounded-full border bg-navy/50 px-4 py-2 font-mono text-xs tracking-[0.3em] text-sky">
            <span className="size-1.5 rounded-full bg-cyan shadow-glow" aria-hidden="true" />
            {t.hero.hello}
          </p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            Saida <span className="text-gradient block">Otanazarova</span>
          </h1>
          <p className="mt-5 font-display text-xl font-semibold text-sky sm:text-2xl">
            {t.hero.title}
          </p>
          <Typewriter words={t.hero.roles} />
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow-blue transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
            >
              {t.hero.explore}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
            >
              <Send className="size-4" />
              {t.hero.contact}
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>

      <a
        href="#about"
        aria-label={t.hero.scroll}
        className="mx-auto mt-16 hidden size-11 place-items-center rounded-full border text-muted-foreground transition-colors hover:border-cyan hover:text-cyan lg:grid"
      >
        <ChevronDown className="size-5 animate-bounce" />
      </a>
    </section>
  );
}
