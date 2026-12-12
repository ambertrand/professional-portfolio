import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="container-page py-16 md:py-20"
      id="about"
      tabIndex={-1}
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
          About me
        </p>
        <h2 className="text-3xl font-bold" id="about-title">
          A little about how I work
        </h2>
        <div className="text-muted-foreground mx-auto mt-6 max-w-3xl space-y-4 text-left text-lg leading-relaxed">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
