import { ArrowUpRight } from "lucide-react";
import { LINKS, useI18n } from "@/lib/i18n";
import { BrandIcon, type BrandName } from "./brand-icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

export function Contact() {
  const { t } = useI18n();
  const links: { name: string; icon: BrandName; href: string; handle: string; hint: string; tone: string }[] = [
    {
      name: "GitHub",
      icon: "github",
      href: LINKS.github,
      handle: "temurbekovnao10-lab",
      hint: t.contact.githubHint,
      tone: "text-foreground",
    },
    {
      name: "Telegram",
      icon: "telegram",
      href: LINKS.telegram,
      handle: "@temurbekovna_o10",
      hint: t.contact.telegramHint,
      tone: "text-brand-telegram",
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 mx-auto h-72 max-w-3xl rounded-full bg-gradient-brand opacity-15 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
          align="center"
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {links.map((link, i) => (
            <li key={link.name}>
              <Reveal delay={i * 110} className="h-full">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/60 hover:shadow-glow sm:p-6"
                >
                  <span
                    className={cn(
                      "grid size-14 place-items-center rounded-2xl border bg-navy/60 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
                      link.tone,
                    )}
                  >
                    <BrandIcon name={link.icon} className="size-7" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold">{link.name}</span>
                    <span className="block truncate font-mono text-sm text-cyan">{link.handle}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{link.hint}</span>
                    <span className="sr-only">({t.contact.newTab})</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan"
                  />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
