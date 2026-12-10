import { SiteShell } from "@/components/layout/site-shell";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <main className="container-page flex-1 py-20" id="main-content">
        <h1 className="text-4xl font-bold">Projects</h1>
        <p className="text-muted-foreground mt-4">
          Project details and case studies are being prepared for the next
          development phase.
        </p>
      </main>
    </SiteShell>
  );
}
