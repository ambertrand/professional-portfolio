import { Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, professionalLinks } from "@/data/profile";

const socialIcons = {
  "https://www.linkedin.com/in/alex-bertrand/": Linkedin,
  "https://github.com/ambertrand": Github,
} as const;

export function ContactCTA() {
  return (
    <section
      aria-labelledby="contact-title"
      className="container-page py-16 md:py-20"
      id="contact"
      tabIndex={-1}
    >
      <div className="bg-primary text-primary-foreground rounded-2xl px-6 py-10 sm:px-10 md:py-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide uppercase">
            Get in touch
          </p>
          <h2 className="mt-2 text-3xl font-bold" id="contact-title">
            Let&apos;s talk about what&apos;s next.
          </h2>
          <a
            className="focus-visible:outline-ring mt-4 inline-block text-xl font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {professionalLinks.map(({ href, ctaLabel }) => {
              const Icon = socialIcons[href];

              return (
                <li key={href}>
                  <Button
                    asChild
                    className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary max-w-full rounded-full bg-transparent whitespace-normal"
                    variant="outline"
                  >
                    <a href={href} rel="noopener noreferrer" target="_blank">
                      <Icon aria-hidden="true" />
                      <span className="break-all">{ctaLabel}</span>
                    </a>
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
