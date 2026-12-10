import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="container-page grid items-center gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:py-20">
      <div>
        <p className="text-primary mb-4 text-sm font-semibold tracking-wide uppercase">
          {profile.title} · {profile.yearsExperience} years of experience
        </p>
        <h1 className="max-w-3xl text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight">
          {profile.headline}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
          {profile.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/#featured-work">
              Explore my work
              <ArrowDownRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${profile.email}`}>Get in touch</a>
          </Button>
        </div>
      </div>
      <figure className="mx-auto w-full max-w-sm md:mx-0 md:justify-self-end">
        <Image
          alt="Portrait of Alex Bertrand"
          className="border-border aspect-[4/5] w-full rounded-t-[45%] rounded-b-2xl border object-cover"
          height={600}
          priority
          sizes="(max-width: 767px) 80vw, 36vw"
          src="/images/Alex-headshot.jpg"
          width={480}
        />
      </figure>
    </section>
  );
}
