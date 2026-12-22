import Header from "./components/Header";
import { AiWorkflow, Contact, Experience, Skills } from "./components/Sections";
import ProjectSheets from "./components/project/ProjectSheets";
import Stage from "./components/stage/Stage";
import { person, site } from "./data/portfolio";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: "Front-end developer",
  url: site.url,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Da Nang", addressCountry: "VN" },
  worksFor: { "@type": "Organization", name: "AZoom" },
  knowsAbout: ["Vue.js", "Nuxt", "React", "Next.js", "TypeScript", "Claude Code", "Model Context Protocol"],
};

export default function Home() {
  return (
    <>
      <a href="#ai" className="sr-only z-[60] rounded bg-white px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip the animated intro
      </a>
      <Header />
      <main>
        <Stage />
        <AiWorkflow />
        <Experience />
        <Skills />
      </main>
      <Contact />
      <ProjectSheets />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
