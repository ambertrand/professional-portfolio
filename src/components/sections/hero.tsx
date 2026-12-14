import Image from "next/image";
import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="container-page grid items-center gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:py-20">
      <div>
        <p className="text-primary mb-4 inline-flex items-center gap-2 text-sm font-medium">
          <span aria-hidden="true" className="bg-primary size-2 rounded-full" />
          Open to new opportunities
        </p>
        <p className="text-primary mb-4 text-sm font-semibold tracking-wide uppercase">
          {profile.title}
        </p>
        <h1 className="max-w-3xl text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight">
          {profile.headline}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
          {profile.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/projects/">
              Explore my work
              <FolderOpen aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/resume/">Download Resume</Link>
          </Button>
        </div>
        <p className="text-muted-foreground mt-4 text-sm">
          Based in New England · Open to remote work
        </p>
      </div>
      <figure className="mx-auto w-full max-w-sm md:mx-0 md:justify-self-end">
        <Image
          alt="Portrait of Alex Bertrand"
          className="border-border aspect-[4/5] w-full rounded-t-[45%] rounded-b-2xl border object-cover"
          height={600}
          fetchPriority="high"
          preload
          sizes="(max-width: 767px) 80vw, 36vw"
          src="/images/headshot_2026.webp"
          width={480}
        />
      </figure>
    </section>
  );
}
