import { labApps } from "@/content/lab";
import { Hero } from "@/components/lab/hero";
import { LabNav } from "@/components/lab/lab-nav";
import { AppSection } from "@/components/lab/app-section";
import { ClosingSection } from "@/components/lab/closing-section";
import { SectionNav } from "@/components/lab/section-nav";

export default function LabPage() {
  return (
    <div
      className="h-screen snap-y snap-mandatory overflow-y-scroll"
      style={{ background: "var(--lab-bg)" }}
      data-lenis-prevent
    >
      <LabNav />
      <SectionNav />
      <Hero />
      {labApps.map((app) => (
        <AppSection key={app.slug} app={app} />
      ))}
      <ClosingSection />
    </div>
  );
}
