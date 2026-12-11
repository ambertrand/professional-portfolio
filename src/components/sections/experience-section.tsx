import { experience } from "@/data/experience";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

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
            Experience
          </p>
          <h2 className="text-3xl font-bold" id="experience-title">
            Career highlights
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5
                        sm:grid-cols-2 lg:grid-cols-3">
          {experience.map(
            ({ icon: Icon, title, description }) => (
              <Card
                key={title}
                className="h-full shadow-none border-primary/40
                           transition-colors duration-200"
              >
                <CardHeader className="space-y-4">
                  <div className="flex size-12 items-center
                                  justify-center rounded-lg
                                  bg-secondary text-primary">
                    <Icon
                      className="size-6"
                      aria-hidden="true"
                    />
                  </div>

                  <CardTitle className="text-lg">
                    {title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-sm leading-relaxed
                                text-muted-foreground">
                    {description}
                  </p>
                </CardContent>
              </Card>
            )
          )}
        </div>
      </div>
    </section>
  );
}
