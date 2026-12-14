"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4 lg:gap-6">
      {navigation.map(({ group, href, label }, index) => {
        const isPageLink = group === "page";
        const isCurrent =
          isPageLink && (pathname === href || pathname === href.slice(0, -1));
        const startsPageGroup =
          isPageLink && navigation[index - 1]?.group !== "page";

        return (
          <Fragment key={href}>
            {startsPageGroup && (
              <li aria-hidden="true" className="flex items-center py-1 md:py-0">
                <span className="bg-foreground block h-px w-full opacity-50 md:h-6 md:w-px" />
              </li>
            )}
            <li>
              {isPageLink ? (
                <Button
                  asChild
                  className={cn(
                    "w-full justify-start md:w-auto md:justify-center",
                    isCurrent && "border-primary text-primary",
                  )}
                  variant="outline"
                >
                  <Link
                    aria-current={isCurrent ? "page" : undefined}
                    href={href}
                    onClick={onNavigate}
                  >
                    {label}
                  </Link>
                </Button>
              ) : (
                <Link
                  className="text-foreground/80 hover:text-primary focus-visible:outline-ring inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                  href={href}
                  onClick={onNavigate}
                >
                  {label}
                </Link>
              )}
            </li>
          </Fragment>
        );
      })}
    </ul>
  );
}
