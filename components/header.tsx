"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { NAV_ITEMS } from "@/data/general";
import LogoButton from "./logo-button";
import NavItem from "./nav-item";
import ResumeButton from "./resume-button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/70 backdrop-blur-md supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="shrink-0">
          <LogoButton />
        </div>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.href} href={item.href}>
              {item.label}
            </NavItem>
          ))}
        </nav>

        <div className="hidden md:block">
          <ResumeButton />
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-accent md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] max-w-sm border-border bg-background p-0">
            <SheetHeader className="border-b border-border/70 px-5 py-5 pr-14">
              <SheetTitle className="font-heading text-lg text-foreground">Menu</SheetTitle>
              <SheetDescription className="text-muted-foreground">
                Navigate the portfolio
              </SheetDescription>
            </SheetHeader>

            <nav className="flex flex-col gap-2 px-5 py-5" aria-label="Mobile">
              {NAV_ITEMS.map((item) => (
                <NavItem
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="w-fit py-2 text-base"
                >
                  {item.label}
                </NavItem>
              ))}
            </nav>

            <div className="mt-auto border-t border-border/70 px-5 py-5">
              <ResumeButton />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}