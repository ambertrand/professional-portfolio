import { SiteShell } from "@/components/layout/site-shell";
import { AboutSection } from "@/components/sections/about-section";
import { CredibilityStrip } from "@/components/sections/credibility-strip";
import { ExpertiseGrid } from "@/components/sections/expertise-grid";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Hero } from "@/components/sections/hero";
import { PersonalInterests } from "@/components/sections/personal-interests";
import { ContactCTA } from "@/components/shared/contact-cta";

export default function HomePage() {
  return (
    <SiteShell>
      <main id="main-content">
        <Hero />
        <CredibilityStrip />
        <AboutSection />
        <FeaturedWork />
        <ExperienceSection />
        <ExpertiseGrid />
        <PersonalInterests />
        <ContactCTA />
      </main>
    </SiteShell>
  );
}
