import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { FeaturedProject } from "@/data/projects";

export function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <Card className="border-border h-full gap-0 overflow-hidden shadow-none">
      <CardHeader className="gap-3">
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
      </CardContent>
      <CardFooter className="border-border mt-5 flex-wrap gap-x-5 gap-y-2 border-t pt-5">
        <a
          className="text-primary focus-visible:outline-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          href={project.links.source}
          rel="noopener noreferrer"
          target="_blank"
        >
          Source code
          <ExternalLink aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        {project.links.live && (
          <a
            className="text-primary focus-visible:outline-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            href={project.links.live}
            rel="noopener noreferrer"
            target="_blank"
          >
            Live project
            <ExternalLink aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </CardFooter>
    </Card>
  );
}
