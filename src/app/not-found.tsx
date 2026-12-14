import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested page does not exist.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <SiteShell>
      <main
        className="container-page flex flex-1 flex-col items-start justify-center py-20"
        id="main-content"
      >
        <p className="text-primary text-sm font-semibold tracking-wide uppercase">
          404
        </p>
        <h1 className="mt-3 text-4xl font-bold">Page not found</h1>
        <p className="text-muted-foreground mt-4">
          The requested page does not exist.
        </p>
        <Link
          className="bg-primary text-primary-foreground mt-6 inline-flex min-h-11 items-center rounded-lg px-5 font-medium hover:opacity-90"
          href="/"
        >
          Return home
        </Link>
      </main>
    </SiteShell>
  );
}
