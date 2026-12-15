import { useI18n, type Dictionary } from "@/lib/i18n";
import { BrandIcon, type BrandName } from "./brand-icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

type SkillKey = keyof Dictionary["skills"]["items"];
type GroupKey = keyof Dictionary["skills"]["groups"];
type Skill = { key: SkillKey; name: string; icon: BrandName; tone: string };

const GROUPS: { key: GroupKey; skills: Skill[] }[] = [
  {
    key: "markup",
    skills: [
      { key: "html", name: "HTML5", icon: "html", tone: "text-brand-html" },
      { key: "css", name: "CSS3", icon: "css", tone: "text-brand-css" },
      { key: "sass", name: "Sass / SCSS", icon: "sass", tone: "text-brand-sass" },
    ],
  },
  {
    key: "frameworks",
    skills: [
      { key: "tailwind", name: "Tailwind CSS", icon: "tailwind", tone: "text-brand-tailwind" },
      { key: "bootstrap", name: "Bootstrap", icon: "bootstrap", tone: "text-brand-bootstrap" },
    ],
  },
  {
    key: "languages",
    skills: [{ key: "javascript", name: "JavaScript", icon: "javascript", tone: "text-brand-js" }],
  },
];

function SkillCard({ skill, text }: { skill: Skill; text: string }) {
  return (
    <li className="group glass relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/50 hover:shadow-glow">
      <div
        aria-hidden="true"
        className={cn(
          "absolute -right-8 -top-8 size-24 rounded-full bg-current opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-40",
          skill.tone,
        )}
      />
      <div
        className={cn(
          "relative grid size-14 place-items-center rounded-2xl border bg-navy/60 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
          skill.tone,
        )}
      >
        <BrandIcon name={skill.icon} className="size-7" />
      </div>
      <h4 className="relative mt-4 font-display text-lg font-semibold text-foreground">
        {skill.name}
      </h4>
      <p className="relative mt-1 text-sm text-muted-foreground">{text}</p>
    </li>
  );
}

export function Skills() {
  const { t } = useI18n();
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-6">
          {GROUPS.map((group, i) => (
            <Reveal
              key={group.key}
              delay={i * 110}
              className={cn(
                "rounded-3xl border bg-navy/30 p-5 sm:p-6",
                group.key === "markup" && "lg:col-span-6",
                group.key === "frameworks" && "lg:col-span-4",
                group.key === "languages" && "lg:col-span-2",
              )}
            >
              <h3 className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-sky">
                <span className="size-2 rounded-full bg-gradient-brand shadow-glow" aria-hidden="true" />
                {t.skills.groups[group.key]}
              </h3>
              <ul
                className={cn(
                  "mt-5 grid gap-4",
                  group.skills.length === 3 && "sm:grid-cols-3",
                  group.skills.length === 2 && "sm:grid-cols-2",
                )}
              >
                {group.skills.map((skill) => (
                  <SkillCard key={skill.key} skill={skill} text={t.skills.items[skill.key]} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
