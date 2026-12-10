import Link from "next/link";
import { navigation, contactEmail } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="border-border bg-background border-t">
      <div className="container-page text-muted-foreground flex flex-col gap-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Alex Bertrand</p>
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
            <li>
              <a
                className="hover:text-foreground focus-visible:outline-ring underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                href={`mailto:${contactEmail}`}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
