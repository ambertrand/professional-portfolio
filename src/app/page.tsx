import { SiteShell } from "@/components/layout/site-shell";
import { CareerHighlights } from "@/components/sections/career-highlights";
import { CredibilityStrip } from "@/components/sections/credibility-strip";
import { ExpertiseGrid } from "@/components/sections/expertise-grid";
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
        <FeaturedWork />
        <CareerHighlights />
        <ExpertiseGrid />
        <PersonalInterests />
        <ContactCTA />
      </main>
    </SiteShell>
  );
}
