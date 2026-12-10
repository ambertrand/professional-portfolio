import { existsSync } from "node:fs";
import { join } from "node:path";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { resumeSkills } from "@/data/skills";

export default function ResumePage() {
  const resumePdfPath = join(
    process.cwd(),
    "public",
    "resume",
    "Alexander_Bertrand_resume.pdf",
  );
  const hasResumePdf = existsSync(resumePdfPath);

  return (
    <SiteShell>
      <main className="container-page flex-1 py-16 md:py-20" id="main-content">
        <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
          Résumé
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.resumeName}
        </h1>
        <p className="text-primary mt-3 text-xl font-medium">{profile.title}</p>
        <p className="text-muted-foreground mt-5 max-w-3xl text-lg leading-relaxed">
          {profile.summary}
        </p>
        <div className="mt-8">
          {hasResumePdf ? (
            <Button asChild size="lg">
              <a
                download="Alexander_Bertrand_resume.pdf"
                href="/resume/Alexander_Bertrand_resume.pdf"
              >
                Download résumé (PDF)
              </a>
            </Button>
          ) : (
            <p
              className="border-border bg-secondary text-secondary-foreground rounded-lg border p-4"
              role="status"
            >
              The downloadable résumé PDF will appear here once the approved
              file is added.
            </p>
          )}
        </div>
        <section aria-labelledby="resume-experience" className="mt-12">
          <h2 className="text-2xl font-bold" id="resume-experience">
            Experience
          </h2>
          <div className="mt-5 space-y-8">
            {experience.map(
              ({ company, contributions, dates, location, role }) => (
                <section key={company}>
                  <p className="text-muted-foreground text-sm">{dates}</p>
                  <h3 className="mt-1 text-lg font-semibold">{role}</h3>
                  <p className="text-muted-foreground">
                    {company} · {location}
                  </p>
                  <ul className="text-muted-foreground marker:text-primary mt-3 list-disc space-y-2 pl-5">
                    {contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </section>
              ),
            )}
          </div>
        </section>
        <section aria-labelledby="resume-expertise" className="mt-10">
          <h2 className="text-2xl font-bold" id="resume-expertise">
            Technical expertise
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {resumeSkills.map(({ title, technologies }) => (
              <section key={title}>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {technologies.join(", ")}
                </p>
              </section>
            ))}
          </div>
        </section>
        <section aria-labelledby="resume-education" className="mt-10">
          <h2 className="text-2xl font-bold" id="resume-education">
            Education &amp; certifications
          </h2>
          <ul className="mt-5 space-y-4">
            {profile.education.map((education) => (
              <li key={education.institution}>
                <h3 className="font-semibold">{education.institution}</h3>
                <p className="text-muted-foreground">
                  {education.qualification}
                </p>
                {"detail" in education && (
                  <p className="text-muted-foreground text-sm">
                    {education.detail}
                  </p>
                )}
              </li>
            ))}
            <li>
              <h3 className="font-semibold">Umbraco</h3>
              <p className="text-muted-foreground">{profile.certification}</p>
            </li>
          </ul>
        </section>
        <section aria-labelledby="resume-interests" className="mt-10">
          <h2 className="text-2xl font-bold" id="resume-interests">
            Interests
          </h2>
          <p className="text-muted-foreground mt-3">
            Former collegiate alpine ski racer · Golf enthusiast · Runner &amp;
            road cyclist
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
