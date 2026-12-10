"use client";

import { Mail, Menu } from "lucide-react";
import { useState } from "react";
import { NavigationLinks } from "@/components/layout/navigation-links";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { contactEmail } from "@/data/navigation";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger asChild>
        <Button
          aria-label="Open navigation menu"
          className="md:hidden"
          size="icon"
          type="button"
          variant="outline"
        >
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        aria-describedby={undefined}
        className="w-[min(20rem,85vw)]"
        side="right"
      >
        <SheetTitle className="px-4 pt-4 text-left">Navigation</SheetTitle>
        <nav aria-label="Mobile navigation" className="px-2">
          <NavigationLinks onNavigate={() => setOpen(false)} />
          <a
            className="text-foreground/80 hover:text-primary focus-visible:outline-ring inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
            href={`mailto:${contactEmail}`}
            onClick={() => setOpen(false)}
          >
            <Mail aria-hidden="true" className="size-4" />
            Contact
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
