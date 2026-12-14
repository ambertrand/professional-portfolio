import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { resume } from "@/data/resume";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "View Alex Bertrand's résumé and software engineering experience.",
  alternates: {
    canonical: "/resume/",
  },
  openGraph: {
    title: "Résumé | Alex Bertrand",
    description:
      "View Alex Bertrand's résumé and software engineering experience.",
    url: "/resume/",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alex Bertrand, Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    title: "Résumé | Alex Bertrand",
    description:
      "View Alex Bertrand's résumé and software engineering experience.",
    images: ["/images/og-image.png"],
  },
};

const resumeDownloadUrl =
  "https://docs.google.com/document/d/1a9UCk6vRVvqXSq5vu7NFlonIkJSpCcX1dwlFVhdbV5U/export?format=pdf";

export default function ResumePage() {
  return (
    <SiteShell>
      <main
        className="bg-secondary flex-1 px-5 py-10 md:px-8 md:py-14"
        id="main-content"
      >
        <div className="mx-auto mb-6 flex w-full max-w-4xl justify-end">
          <Button asChild size="lg">
            <a href={resumeDownloadUrl}>Download resume</a>
          </Button>
        </div>
        <article
          aria-labelledby="resume-name"
          className="mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white px-6 py-10 text-slate-900 shadow-xl shadow-slate-900/10 sm:px-12 md:px-16 md:py-14"
        >
          <header className="text-center">
            <h1
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              id="resume-name"
            >
              {resume.name}
            </h1>
            <p className="mt-2 text-lg font-semibold text-emerald-800">
              {resume.title}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center text-sm text-slate-600">
              <a href={`mailto:${resume.email}`}>{resume.email}</a>
              <a
                className="ml-3 border-l border-slate-300 pl-3"
                href={`tel:${resume.phoneHref}`}
              >
                {resume.phone}
              </a>
            </div>
            <ul className="mt-2 flex flex-wrap items-center justify-center text-sm text-slate-600">
              {resume.links.map(({ href, label }, index) => (
                <li
                  className={
                    index > 0
                      ? "ml-3 border-l border-slate-300 pl-3"
                      : undefined
                  }
                  key={label}
                >
                  <a
                    className="underline underline-offset-4 hover:text-emerald-800"
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <section aria-labelledby="resume-summary" className="mt-8">
            <h2
              className="border-b border-slate-200 pb-2 text-xl font-bold"
              id="resume-summary"
            >
              Professional Summary
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {resume.summary}
            </p>
          </section>

          <section aria-labelledby="resume-skills" className="mt-8">
            <h2
              className="border-b border-slate-200 pb-2 text-xl font-bold"
              id="resume-skills"
            >
              Technical Skills
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {resume.skills.map(({ category, details }) => (
                <div key={category}>
                  <h3 className="text-sm font-semibold">{category}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-experience" className="mt-8">
            <h2
              className="border-b border-slate-200 pb-2 text-xl font-bold"
              id="resume-experience"
            >
              Professional Experience
            </h2>
            <div className="mt-4 space-y-6">
              {resume.positions.map((position) => (
                <section key={position.company}>
                  <h3 className="font-semibold">
                    {position.company} – {position.location}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {position.role} | {position.dates}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 marker:text-emerald-800">
                    {position.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-education" className="mt-8">
            <h2
              className="border-b border-slate-200 pb-2 text-xl font-bold"
              id="resume-education"
            >
              Education &amp; certifications
            </h2>
            <ul className="mt-4 space-y-3">
              {resume.education.map((education) => (
                <li key={`${education.institution}-${education.qualification}`}>
                  <h3 className="text-sm font-semibold">
                    {education.institution}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {education.qualification}
                  </p>
                  {"detail" in education && (
                    <p className="text-sm text-slate-600">{education.detail}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </SiteShell>
  );
}
