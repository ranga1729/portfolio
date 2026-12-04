"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/general";
import LogoButton from "./logo-button";
import NavItem from "./nav-item";
import ResumeButton from "./resume-button";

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

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-accent md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border/60 bg-background/95 px-4 py-4 md:hidden"
        >
          <nav className="mx-auto flex w-full max-w-6xl flex-col gap-4" aria-label="Mobile">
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
            <div className="pt-2">
              <ResumeButton />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}