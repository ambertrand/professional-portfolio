import Link from "next/link";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { NavigationLinks } from "@/components/layout/navigation-links";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-border bg-background border-b">
      <div className="container-page flex min-h-18 items-center justify-between gap-4">
        <Link
          aria-label="AB, Alex Bertrand home"
          className="text-primary text-xl font-bold tracking-tight"
          href="/"
        >
          AB
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <nav aria-label="Main navigation" className="hidden md:block">
            <NavigationLinks />
          </nav>
          <ThemeToggle />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
