import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/data/experience";

export function CareerHighlights() {
  return (
    <section
      aria-labelledby="career-highlights-title"
      className="bg-secondary py-16 md:py-20"
    >
      <div className="container-page">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
              Career highlights
            </p>
            <h2 className="text-3xl font-bold" id="career-highlights-title">
              Experience
            </h2>
          </div>
          <Button asChild variant="ghost">
            <Link href="/experience/">
              View experience <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {experience.map(({ company, dates, location, role }) => (
            <li
              className="border-border bg-card rounded-xl border p-5"
              key={company}
            >
              <Badge className="mb-3" variant="outline">
                {dates}
              </Badge>
              <h3 className="text-lg font-semibold">{role}</h3>
              <p className="text-muted-foreground mt-1">
                {company} · {location}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
