import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { BeyondResumeSection } from "@/components/site/beyond-resume-section";
import { ProjectsGrid } from "@/components/site/projects-grid";
import { ContactSection } from "@/components/site/contact-section";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectsGrid />
        <BeyondResumeSection />
        <ContactSection />
      </main>
    </>
  );
}
