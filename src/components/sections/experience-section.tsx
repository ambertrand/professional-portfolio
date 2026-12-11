import { Badge } from "@/components/ui/badge";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-title"
      className="bg-secondary py-16 md:py-20"
      id="experience"
      tabIndex={-1}
    >
      <div className="container-page">
        <div className="mb-8">
          <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
            Career
          </p>
          <h2 className="text-3xl font-bold" id="experience-title">
            Experience
          </h2>
        </div>
        <ol className="grid gap-5 lg:grid-cols-2">
          {experience.map(
            ({ company, contributions, dates, location, role }) => (
              <li
                className="border-border bg-card rounded-xl border p-6"
                key={company}
              >
                <Badge className="mb-3" variant="outline">
                  {dates}
                </Badge>
                <h3 className="text-lg font-semibold">{role}</h3>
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
      </div>
    </section>
  );
}
