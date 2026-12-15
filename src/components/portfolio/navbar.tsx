import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SECTIONS = ["home", "about", "skills", "projects", "education", "contact"] as const;
type SectionId = (typeof SECTIONS)[number];
// Sections without a nav entry light up the entry before them.
const OBSERVED: Record<string, SectionId> = {
  home: "home",
  about: "about",
  skills: "skills",
  projects: "projects",
  education: "education",
  learning: "education",
  contact: "contact",
};

function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  const options: { value: Lang; label: string }[] = [
    { value: "en", label: "EN" },
    { value: "uz", label: "UZ" },
  ];
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("flex items-center rounded-full border bg-navy/60 p-1", className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={lang === option.value}
          onClick={() => setLang(option.value)}
          className={cn(
            "rounded-full px-3 py-1.5 font-mono text-xs font-medium transition-all duration-300",
            lang === option.value
              ? "bg-gradient-brand text-primary-foreground shadow-glow"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<SectionId>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = OBSERVED[entry.target.id];
          if (entry.isIntersecting && id) setActive(id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of Object.keys(OBSERVED)) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  // Slide the underline to the active link; re-measure when labels change size.
  useEffect(() => {
    const measure = () => {
      const node = linkRefs.current[active];
      if (node) setIndicator({ left: node.offsetLeft, width: node.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, lang]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b bg-navy/75 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="font-display text-xl font-extrabold tracking-[0.2em]"
        >
          <span className="text-gradient">SAIDA</span>
          <span className="text-cyan">.</span>
        </a>

        <nav aria-label={t.nav.main} className="relative hidden items-center lg:flex">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              ref={(node) => {
                linkRefs.current[id] = node;
              }}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors duration-300",
                active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.nav[id]}
            </a>
          ))}
          {indicator ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 h-0.5 rounded-full bg-gradient-brand shadow-glow transition-all duration-500 ease-out"
              style={{ left: indicator.left + 16, width: Math.max(indicator.width - 32, 0) }}
            />
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border bg-navy/60 text-foreground transition-colors hover:text-cyan lg:hidden"
          >
            <span className="relative size-5">
              <Menu
                className={cn(
                  "absolute inset-0 size-5 transition-all duration-300",
                  open ? "rotate-90 scale-50 opacity-0" : "opacity-100",
                )}
              />
              <X
                className={cn(
                  "absolute inset-0 size-5 transition-all duration-300",
                  open ? "opacity-100" : "-rotate-90 scale-50 opacity-0",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-400 ease-out lg:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <nav aria-label={t.nav.main} className="overflow-hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 pb-6 pt-2 sm:px-8">
            {SECTIONS.map((id, i) => (
              <li
                key={id}
                className={cn(
                  "transition-all duration-500",
                  open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
                )}
                style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }}
              >
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    active === id
                      ? "bg-gradient-soft text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="font-mono text-xs text-cyan">0{i + 1}</span>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
