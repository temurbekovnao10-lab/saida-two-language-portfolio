import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "uz";

export const LINKS = {
  github: "https://github.com/temurbekovnao10-lab/portfolio",
  telegram: "https://t.me/temurbekovna_o10",
} as const;

const en = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    main: "Main navigation",
  },
  hero: {
    hello: "HELLO, I'M",
    title: "Junior Frontend Developer",
    description: "Creating modern, creative, and interactive web experiences with passion.",
    roles: ["Frontend Developer", "Creative Thinker", "Lifelong Learner", "Future Web Developer"],
    explore: "Explore My Work",
    contact: "Contact Me",
    pause: "Pause typing animation",
    play: "Play typing animation",
    scroll: "Scroll down",
    codeRole: "Junior Frontend Developer",
    codeLocation: "Uzbekistan",
    codeLoves: ["design", "code", "learning"],
    status: "Always learning",
  },
  about: {
    eyebrow: "About me",
    title: "A young developer with big curiosity",
    p1: "Hello! I'm Saida Otanazarova, a 16-year-old Frontend Developer from Uzbekistan. I enjoy turning creative ideas into beautiful, interactive and user-friendly web experiences.",
    p2: "I work with HTML, CSS, Sass, Tailwind CSS, Bootstrap and JavaScript. I'm currently studying at the Muhammad al-Khwarizmi's Heirs Project in Yangiariq District, where I keep developing my programming skills and exploring new technologies.",
    p3: "Frontend development, creative design and modern websites are what excite me most. My journey has just begun, and I'm always ready to learn, experiment and grow.",
    goalLabel: "My goal",
    goal: "To become a skilled frontend developer who builds websites people love to use.",
    facts: {
      age: "Age",
      ageValue: "16",
      location: "Location",
      locationValue: "Yangiariq District, Uzbekistan",
      education: "Education",
      educationValue: "Muhammad al-Khwarizmi's Heirs Project",
      focus: "Focus",
      focusValue: "Frontend development",
    },
  },
  skills: {
    eyebrow: "Skills & technologies",
    title: "The tools I build with",
    description: "The technologies I use to bring ideas to the screen.",
    groups: {
      markup: "Markup & Styling",
      frameworks: "CSS Frameworks",
      languages: "Programming Languages",
    },
    items: {
      html: "The structure behind every web page.",
      css: "Layouts, colors and animations.",
      sass: "Cleaner, better organized styles.",
      tailwind: "Fast, utility-first styling.",
      bootstrap: "Responsive layouts and ready-made components.",
      javascript: "Interactivity and logic for the web.",
    },
  },
  projects: {
    eyebrow: "Projects",
    title: "My work",
    emptyTitle: "New projects are coming soon!",
    emptyText: "This space is reserved for my upcoming work. Check back soon to see what I've been building.",
    emptyCta: "Visit my GitHub",
    live: "Live site",
    code: "Code",
  },
  education: {
    eyebrow: "Education",
    title: "Where I'm learning",
    school: "Muhammad al-Khwarizmi's Heirs Project",
    location: "Yangiariq District, Uzbekistan",
    description:
      "Developing programming knowledge, improving technical skills, and exploring the world of modern web development.",
    badge: "Currently studying",
  },
  learning: {
    eyebrow: "Currently learning",
    title: "Always Learning, Always Growing.",
    description:
      "I'm continuously improving my frontend development skills, exploring modern technologies, and challenging myself with new ideas.",
    steps: ["Curiosity", "Practice", "Growth"],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's Connect!",
    description: "Have an idea or want to connect? Feel free to reach out!",
    githubHint: "See my code",
    telegramHint: "Send me a message",
    newTab: "opens in a new tab",
  },
  footer: {
    role: "Junior Frontend Developer",
    rights: "© 2026 Saida Otanazarova. All rights reserved.",
    top: "Back to top",
  },
};

export type Dictionary = typeof en;

const uz: Dictionary = {
  nav: {
    home: "Bosh sahifa",
    about: "Men haqimda",
    skills: "Koʻnikmalar",
    projects: "Loyihalar",
    education: "Taʼlim",
    contact: "Aloqa",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    language: "Til",
    main: "Asosiy menyu",
  },
  hero: {
    hello: "SALOM, MEN",
    title: "Junior Frontend dasturchi",
    description: "Zamonaviy, ijodiy va interaktiv veb-sahifalarni ishtiyoq bilan yarataman.",
    roles: ["Frontend dasturchi", "Ijodkor fikrlovchi", "Doimiy oʻrganuvchi", "Kelajak veb-dasturchisi"],
    explore: "Ishlarimni koʻring",
    contact: "Bogʻlanish",
    pause: "Yozilish animatsiyasini toʻxtatish",
    play: "Yozilish animatsiyasini davom ettirish",
    scroll: "Pastga oʻtish",
    codeRole: "Junior Frontend dasturchi",
    codeLocation: "Oʻzbekiston",
    codeLoves: ["dizayn", "kod", "oʻrganish"],
    status: "Doim oʻrganaman",
  },
  about: {
    eyebrow: "Men haqimda",
    title: "Qiziquvchan yosh dasturchi",
    p1: "Salom! Men Saida Otanazarova — oʻzbekistonlik 16 yoshli Frontend dasturchiman. Ijodiy gʻoyalarni chiroyli, interaktiv va foydalanuvchiga qulay veb-sahifalarga aylantirishni yaxshi koʻraman.",
    p2: "HTML, CSS, Sass, Tailwind CSS, Bootstrap va JavaScript bilan ishlayman. Hozirda Yangiariq tumanidagi “Muhammad al-Xorazmiy vorislari” loyihasida oʻqiyman. U yerda dasturlash koʻnikmalarimni rivojlantirib, yangi texnologiyalarni oʻrganib boryapman.",
    p3: "Meni eng koʻp frontend dasturlash, ijodiy dizayn va zamonaviy veb-saytlar qiziqtiradi. Yoʻlim endigina boshlandi — oʻrganishga, tajriba qilishga va oʻsishga doim tayyorman.",
    goalLabel: "Maqsadim",
    goal: "Odamlar foydalanishni yaxshi koʻradigan saytlar yaratadigan malakali frontend dasturchi boʻlish.",
    facts: {
      age: "Yosh",
      ageValue: "16",
      location: "Manzil",
      locationValue: "Yangiariq tumani, Oʻzbekiston",
      education: "Taʼlim",
      educationValue: "“Muhammad al-Xorazmiy vorislari” loyihasi",
      focus: "Yoʻnalish",
      focusValue: "Frontend dasturlash",
    },
  },
  skills: {
    eyebrow: "Koʻnikmalar va texnologiyalar",
    title: "Men ishlatadigan vositalar",
    description: "Gʻoyalarni ekranga olib chiqishda foydalanadigan texnologiyalarim.",
    groups: {
      markup: "Belgilash va uslublar",
      frameworks: "CSS freymvorklari",
      languages: "Dasturlash tillari",
    },
    items: {
      html: "Har bir veb-sahifaning tuzilishi.",
      css: "Joylashuv, ranglar va animatsiyalar.",
      sass: "Toza va tartibli uslublar.",
      tailwind: "Tez va qulay utility uslublar.",
      bootstrap: "Moslashuvchan sahifalar va tayyor komponentlar.",
      javascript: "Veb uchun interaktivlik va mantiq.",
    },
  },
  projects: {
    eyebrow: "Loyihalar",
    title: "Mening ishlarim",
    emptyTitle: "Yangi loyihalar tez orada!",
    emptyText: "Bu joy boʻlajak ishlarim uchun ajratilgan. Nimalar yaratayotganimni koʻrish uchun tez orada yana tashrif buyuring.",
    emptyCta: "GitHub sahifam",
    live: "Saytni koʻrish",
    code: "Kod",
  },
  education: {
    eyebrow: "Taʼlim",
    title: "Qayerda oʻqiyman",
    school: "“Muhammad al-Xorazmiy vorislari” loyihasi",
    location: "Yangiariq tumani, Oʻzbekiston",
    description:
      "Dasturlash boʻyicha bilimlarni oshirish, texnik koʻnikmalarni rivojlantirish va zamonaviy veb-dasturlash olamini kashf etish.",
    badge: "Hozirda oʻqiyapman",
  },
  learning: {
    eyebrow: "Hozir oʻrganyapman",
    title: "Doim oʻrganaman, doim oʻsaman.",
    description:
      "Frontend boʻyicha koʻnikmalarimni muntazam oshirib, zamonaviy texnologiyalarni oʻrganib, oʻzimni yangi gʻoyalar bilan sinab koʻraman.",
    steps: ["Qiziqish", "Amaliyot", "Oʻsish"],
  },
  contact: {
    eyebrow: "Aloqa",
    title: "Keling, bogʻlanamiz!",
    description: "Gʻoyangiz bormi yoki shunchaki tanishmoqchimisiz? Bemalol yozing!",
    githubHint: "Kodlarimni koʻring",
    telegramHint: "Menga xabar yozing",
    newTab: "yangi oynada ochiladi",
  },
  footer: {
    role: "Junior Frontend dasturchi",
    rights: "© 2026 Saida Otanazarova. Barcha huquqlar himoyalangan.",
    top: "Yuqoriga qaytish",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { en, uz };

const STORAGE_KEY = "saida-lang";

type I18nValue = { lang: Lang; setLang: (lang: Lang) => void; t: Dictionary };

const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // English on the server and first paint; the saved choice is applied after mount.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    if (window.localStorage.getItem(STORAGE_KEY) === "uz") setLangState("uz");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang: (next) => {
        setLangState(next);
        window.localStorage.setItem(STORAGE_KEY, next);
      },
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside LanguageProvider");
  return value;
}
