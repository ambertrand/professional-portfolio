import type { Metadata } from "next";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { ProjectCard } from "@/components/sections/project-card";
import { Card, CardContent } from "@/components/ui/card";
import { professionalLinks } from "@/data/profile";
import { projectsPageProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects by Alex Bertrand.",
  alternates: {
    canonical: "/projects/",
  },
  openGraph: {
    title: "Projects | Alex Bertrand",
    description: "Selected projects by Alex Bertrand.",
    url: "/projects/",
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
    title: "Projects | Alex Bertrand",
    description: "Selected projects by Alex Bertrand.",
    images: ["/images/og-image.png"],
  },
};

export default function ProjectsPage() {
  const githubProfile = professionalLinks.find(
    ({ label }) => label === "GitHub",
  );

  if (!githubProfile) {
    throw new Error("The GitHub profile link is missing.");
  }

  return (
    <SiteShell>
      <main className="container-page flex-1 py-16 md:py-20" id="main-content">
        <header className="mx-auto mb-10 max-w-2xl text-left">
          <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
            Selected work
          </p>
          <h1 className="text-4xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            A selection of products I&apos;m building and projects I&apos;ve
            worked on — the rest of my work can be viewed on GitHub.
          </p>
        </header>
        <section aria-labelledby="project-list-title">
          <h2 className="sr-only" id="project-list-title">
            Selected projects
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projectsPageProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
            <a
              className="group focus-visible:outline-ring block h-full rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4"
              href={githubProfile.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Card className="border-border group-hover:border-primary group-focus-visible:border-primary h-full gap-0 overflow-hidden py-10 shadow-none transition-colors">
                <CardContent className="flex h-full flex-col items-center justify-center gap-5 text-center">
                  <FolderOpen
                    aria-hidden="true"
                    className="text-primary size-8"
                  />
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    View all my work on GitHub
                  </p>
                  <p className="text-primary inline-flex items-center gap-2 text-sm font-semibold">
                    {githubProfile.ctaLabel}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </p>
                </CardContent>
              </Card>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
