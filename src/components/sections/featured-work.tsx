import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/sections/project-card";
import { Button } from "@/components/ui/button";
import { featuredProjects } from "@/data/projects";

export function FeaturedWork() {
  return (
    <section
      aria-labelledby="featured-work-title"
      className="container-page py-16 md:py-20"
      id="featured-work"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
            Selected work
          </p>
          <h2 className="text-3xl font-bold" id="featured-work-title">
            A few things I&apos;ve built
          </h2>
        </div>
        <Button asChild variant="ghost">
          <Link href="/projects/">
            All projects <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
