import { SiteShell } from "@/components/layout/site-shell";
import { CareerHighlights } from "@/components/sections/career-highlights";
import { ExpertiseGrid } from "@/components/sections/expertise-grid";
import { PersonalInterests } from "@/components/sections/personal-interests";
import { ContactCTA } from "@/components/shared/contact-cta";
import { profile } from "@/data/profile";

export default function AboutPage() {
  return (
    <SiteShell>
      <main id="main-content">
        <section className="container-page py-16 md:py-20">
          <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
            About me
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            A little about how I work
          </h1>
          <p className="text-muted-foreground mt-6 max-w-3xl text-lg leading-relaxed">
            {profile.about}
          </p>
          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-bold">Engineering philosophy</h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              I aim to build secure, maintainable, high-performance software
              that improves the experience for the people who use it and
              supports the goals of the organizations behind it.
            </p>
          </div>
        </section>
        <CareerHighlights />
        <ExpertiseGrid />
        <PersonalInterests />
        <ContactCTA />
      </main>
    </SiteShell>
  );
}
