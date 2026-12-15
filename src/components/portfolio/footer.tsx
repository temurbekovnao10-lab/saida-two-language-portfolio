import { ArrowUp } from "lucide-react";
import { LINKS, useI18n } from "@/lib/i18n";
import { BrandIcon, type BrandName } from "./brand-icons";

const SOCIAL: { name: string; icon: BrandName; href: string }[] = [
  { name: "GitHub", icon: "github", href: LINKS.github },
  { name: "Telegram", icon: "telegram", href: LINKS.telegram },
];

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative border-t bg-navy/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-lg font-extrabold tracking-[0.2em]">SAIDA OTANAZAROVA</p>
          <p className="mt-1 text-sm text-cyan">{t.footer.role}</p>
        </div>
        <ul className="flex items-center gap-3">
          {SOCIAL.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.name} (${t.contact.newTab})`}
                className="grid size-11 place-items-center rounded-full border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan hover:text-cyan hover:shadow-glow"
              >
                <BrandIcon name={item.icon} className="size-5" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#home"
              aria-label={t.footer.top}
              className="grid size-11 place-items-center rounded-full bg-gradient-brand text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              <ArrowUp className="size-5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
      <p className="border-t px-5 py-5 text-center text-xs text-muted-foreground">
        {t.footer.rights}
      </p>
    </footer>
  );
}
