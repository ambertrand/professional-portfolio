import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { AboutSection } from "@/components/sections/about-section";
import { CredibilityStrip } from "@/components/sections/credibility-strip";
import { ExpertiseGrid } from "@/components/sections/expertise-grid";
import { ExperienceSection } from "@/components/sections/experience-section";
import { Hero } from "@/components/sections/hero";
import { PersonalInterests } from "@/components/sections/personal-interests";
import { ContactCTA } from "@/components/shared/contact-cta";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <SiteShell>
      <main id="main-content">
        <Hero />
        <CredibilityStrip />
        <ExpertiseGrid />
        <ExperienceSection />
        <AboutSection />
        <PersonalInterests />
        <ContactCTA />
      </main>
    </SiteShell>
  );
}
