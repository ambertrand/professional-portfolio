import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function ContactCTA() {
  return (
    <section
      aria-labelledby="contact-title"
      className="container-page py-16 md:py-20"
      id="contact"
      tabIndex={-1}
    >
      <div className="bg-primary text-primary-foreground rounded-2xl px-6 py-10 sm:px-10 md:py-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide uppercase">
            Get in touch
          </p>
          <h2 className="mt-2 text-3xl font-bold" id="contact-title">
            Let&apos;s talk about what&apos;s next.
          </h2>
          <p className="text-primary-foreground/90 mt-3">
            Reach me by email. It will open your configured email application.
          </p>
          <Button
            asChild
            className="bg-background text-foreground hover:bg-background/90 mt-6"
            size="lg"
            variant="secondary"
          >
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              Email Alex
            </a>
          </Button>
          <p className="mt-5 text-sm">
            Or email me directly:{" "}
            <a
              className="focus-visible:outline-primary-foreground font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
