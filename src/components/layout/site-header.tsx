import Link from "next/link";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { NavigationLinks } from "@/components/layout/navigation-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { contactEmail } from "@/data/navigation";

export function SiteHeader() {
  return (
    <header className="border-border bg-background border-b">
      <div className="container-page flex min-h-18 items-center justify-between gap-4">
        <Link
          aria-label="Alex Bertrand home"
          className="text-primary text-xl font-bold tracking-tight"
          href="/"
        >
          AB
        </Link>
        <nav aria-label="Main navigation" className="hidden md:block">
          <NavigationLinks />
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex" variant="outline">
            <a href={`mailto:${contactEmail}`}>Contact</a>
          </Button>
          <ThemeToggle />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
