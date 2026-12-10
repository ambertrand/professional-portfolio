import { SiteShell } from "@/components/layout/site-shell";

export default function HomePage() {
  return (
    <SiteShell>
      <main
        className="container-page flex flex-1 flex-col items-start justify-center py-20 md:py-32"
        id="main-content"
      >
        <p className="text-primary mb-3 text-sm font-semibold tracking-wide uppercase">
          Portfolio preview
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          A new portfolio is taking shape.
        </h1>
        <p className="text-muted-foreground mt-5 max-w-2xl text-lg">
          This development preview is being built before any production release.
        </p>
      </main>
    </SiteShell>
  );
}
