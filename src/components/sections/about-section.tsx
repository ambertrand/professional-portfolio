import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="container-page py-16 md:py-20"
      id="about"
      tabIndex={-1}
    >
      <div className="max-w-3xl">
        <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
          About me
        </p>
        <h2 className="text-3xl font-bold" id="about-title">
          A little about how I work
        </h2>
        <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
          {profile.about}
        </p>
        <div className="mt-10">
          <h3 className="text-2xl font-bold">Engineering philosophy</h3>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            I aim to build secure, maintainable, high-performance software that
            improves the experience for the people who use it and supports the
            goals of the organizations behind it.
          </p>
        </div>
      </div>
    </section>
  );
}
