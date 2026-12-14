import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { expertise } from "@/data/skills";

export function ExpertiseGrid() {
  return (
    <section
      aria-labelledby="expertise-title"
      className="container-page py-16 md:py-20"
      id="expertise"
      tabIndex={-1}
    >
      <div className="mb-8 max-w-2xl">
        <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
          Areas of expertise
        </p>
        <h2 className="text-3xl font-bold" id="expertise-title">
          Tools and technologies
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map(({ title, technologies }) => (
          <Card className="border-border shadow-none" key={title}>
            <CardHeader className="pb-0">
              <CardTitle className="text-lg">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul
                aria-label={`${title} technologies`}
                className="flex flex-wrap gap-2"
              >
                {technologies.map((technology) => (
                  <li key={technology}>
                    <Badge variant="outline">{technology}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
