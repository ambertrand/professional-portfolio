import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <SiteShell>
      <main className="container-page flex-1 py-16 md:py-20" id="main-content">
        <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
          Career
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Experience
        </h1>
        <p className="text-muted-foreground mt-5 max-w-2xl text-lg">
          Experience and contributions below are taken from the résumé.
        </p>
        <ol className="border-border mt-10 max-w-4xl space-y-8 border-l pl-6">
          {experience.map(
            ({ company, contributions, dates, location, role }) => (
              <li className="relative" key={company}>
                <span
                  aria-hidden="true"
                  className="bg-primary ring-background absolute top-1 -left-[1.95rem] size-3 rounded-full ring-4"
                />
                <Badge className="mb-3" variant="outline">
                  {dates}
                </Badge>
                <h2 className="text-2xl font-bold">{role}</h2>
                <p className="text-muted-foreground mt-1">
                  {company} · {location}
                </p>
                <ul className="text-muted-foreground marker:text-primary mt-4 list-disc space-y-2 pl-5">
                  {contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </li>
            ),
          )}
        </ol>
      </main>
    </SiteShell>
  );
}
