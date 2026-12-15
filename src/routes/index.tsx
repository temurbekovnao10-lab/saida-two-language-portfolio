import { createFileRoute } from "@tanstack/react-router";
import { LanguageProvider } from "@/lib/i18n";
import { About } from "@/components/portfolio/about";
import { Contact } from "@/components/portfolio/contact";
import { Education } from "@/components/portfolio/education";
import { Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { Learning } from "@/components/portfolio/learning";
import { Navbar } from "@/components/portfolio/navbar";
import { Projects } from "@/components/portfolio/projects";
import { Skills } from "@/components/portfolio/skills";

const TITLE = "Saida Otanazarova — Junior Frontend Developer";
const DESCRIPTION =
  "Saida Otanazarova is a young Junior Frontend Developer from Uzbekistan who builds modern, creative and interactive websites with HTML, CSS, Sass, Tailwind CSS, Bootstrap and JavaScript.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <div className="relative isolate">
        {/* Ambient background */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute -left-40 -top-40 size-[34rem] animate-glow rounded-full bg-electric/25 blur-[120px]" />
          <div className="absolute -right-40 top-1/3 size-[30rem] animate-glow rounded-full bg-cyan/15 blur-[120px] [animation-delay:2s]" />
        </div>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Learning />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
