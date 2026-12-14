import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { FeaturedProject } from "@/data/projects";

export function ProjectCard({ project }: { project: FeaturedProject }) {
  const { source, live } = project.links ?? {};

  return (
    <Card
      className={cn(
        "border-border h-full gap-0 overflow-hidden shadow-none",
        project.image && "py-0",
      )}
    >
      {project.image && (
        <Image
          alt={project.image.alt}
          className="border-border h-52 w-full border-b object-cover"
          height={project.image.height}
          src={project.image.src}
          width={project.image.width}
        />
      )}
      <CardHeader className={cn("gap-3", project.image && "pt-6")}>
        <Badge
          className="w-fit"
          variant={project.status === "Completed" ? "secondary" : "outline"}
        >
          {project.status}
        </Badge>
        <CardTitle className="text-xl">
          <h3>{project.title}</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {project.summary}
        </p>
        {project.technologies.length > 0 && (
          <ul
            aria-label={`${project.title} technologies`}
            className="mt-5 flex flex-wrap gap-2"
          >
            {project.technologies.map((technology) => (
              <li key={technology}>
                <Badge variant="outline">{technology}</Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      {(source || live) && (
        <CardFooter
          className={cn(
            "border-border mt-5 flex-wrap gap-x-5 gap-y-2 border-t pt-5",
            project.image && "pb-6",
          )}
        >
          {source && (
            <a
              className="text-primary focus-visible:outline-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              href={source}
              rel="noopener noreferrer"
              target="_blank"
            >
              Source code
              <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {typeof live === "object" ? (
            <span
              aria-disabled="true"
              className="text-muted-foreground inline-flex min-h-11 cursor-not-allowed items-center gap-2 text-sm font-semibold opacity-60"
            >
              Live project
              <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(not available yet)</span>
            </span>
          ) : live ? (
            <a
              className="text-primary focus-visible:outline-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              href={live}
              rel="noopener noreferrer"
              target="_blank"
            >
              Live project
              <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </CardFooter>
      )}
    </Card>
  );
}
