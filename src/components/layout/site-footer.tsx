import Link from "next/link";
import { navigation } from "@/data/navigation";
import { profile, professionalLinks } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-border bg-background border-t">
      <div className="container-page text-muted-foreground flex flex-col gap-6 py-8 text-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    className="hover:text-foreground focus-visible:outline-ring underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-border flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Email:{" "}
            <a
              className="text-foreground font-medium underline underline-offset-4"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
          </p>
          <nav aria-label="Professional profiles">
            <ul className="flex gap-5">
              {professionalLinks.map(({ href, label }) => (
                <li key={label}>
                  <a
                    className="hover:text-foreground focus-visible:outline-ring inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
