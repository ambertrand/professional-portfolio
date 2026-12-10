"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
      {navigation.map(({ href, label }) => {
        const isCurrent = pathname === href || pathname === href.slice(0, -1);

        return (
          <li key={href}>
            <Link
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "text-foreground/80 hover:text-primary focus-visible:outline-ring inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
                isCurrent && "text-primary",
              )}
              href={href}
              onClick={onNavigate}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
