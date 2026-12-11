"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { NavigationLinks } from "@/components/layout/navigation-links";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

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
        </nav>
      </SheetContent>
    </Sheet>
  );
}
