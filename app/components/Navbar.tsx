"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  variant?: "dining" | "subpage";
}

export function Navbar({ variant = "dining" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  if (variant === "subpage") {
    return (
      <header className="sticky top-0 z-40 border-b border-light-outline/10 dark:border-dark-outline/15 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md transition-colors duration-theme-switch">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
          <Link
            href="/dining"
            aria-label="Back to Dining"
            className="group inline-flex items-center gap-2 min-h-[44px] font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary shrink-0"
          >
            <span className="transition-transform duration-button-hover group-hover:-translate-x-1">
              ←
            </span>
            <span className="hidden sm:inline">Back to Dining</span>
          </Link>

          <Link
            href="/dining"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary whitespace-nowrap shrink-0"
          >
            CASA <span className="text-gold-rose">ITALIA.</span>
          </Link>

          <div className="flex items-center gap-4 shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline/10 dark:border-dark-outline/15 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md transition-colors duration-theme-switch">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
          className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary whitespace-nowrap shrink-0"
        >
          CASA <span className="text-gold-rose">ITALIA.</span>
        </a>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            aria-current={pathname === "/dining" ? "page" : undefined}
            className={`font-label text-label-lg whitespace-nowrap transition-colors duration-button-hover hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary ${
              pathname === "/dining"
                ? "text-light-primary dark:text-dark-primary border-b border-light-primary dark:border-dark-primary pb-0.5"
                : "text-light-on-surface dark:text-dark-on-surface"
            }`}
          >
            Home
          </a>
          <a
            href="#story"
            className="font-label text-label-lg whitespace-nowrap text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Our Story
          </a>
          <Link
            href="/menu"
            aria-current={pathname === "/menu" ? "page" : undefined}
            className={`font-label text-label-lg whitespace-nowrap transition-colors duration-button-hover hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary ${
              pathname === "/menu"
                ? "text-light-primary dark:text-dark-primary border-b border-light-primary dark:border-dark-primary pb-0.5"
                : "text-light-on-surface dark:text-dark-on-surface"
            }`}
          >
            Menu
          </Link>
          <a
            href="#gallery"
            className="font-label text-label-lg whitespace-nowrap text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Experience
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />

          <Link
            href="/reservation"
            className="group hidden sm:inline-flex items-center gap-2 whitespace-nowrap bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-6 py-3.5 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            <span>Book a Table</span>
            <span className="transition-transform duration-button-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-light-on-surface dark:text-dark-on-surface border border-light-outline/20 dark:border-dark-outline/20 cursor-pointer transition-colors duration-button-hover enabled:hover:border-light-primary enabled:hover:text-light-primary enabled:active:bg-light-surface-container-high dark:enabled:hover:border-dark-primary dark:enabled:hover:text-dark-primary dark:enabled:active:bg-dark-surface-container-high focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-light-outline/10 dark:border-dark-outline/15 bg-light-surface dark:bg-dark-surface px-6 py-6 flex flex-col gap-4">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Home
          </a>
          <a
            href="#story"
            onClick={() => setMenuOpen(false)}
            className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Our Story
          </a>
          <Link
            href="/menu"
            onClick={() => setMenuOpen(false)}
            className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Menu
          </Link>
          <a
            href="#gallery"
            onClick={() => setMenuOpen(false)}
            className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary active:text-light-primary-hover dark:hover:text-dark-primary dark:active:text-dark-secondary-light transition-colors duration-button-hover focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Experience
          </a>
          <Link
            href="/reservation"
            onClick={() => setMenuOpen(false)}
            className="inline-block w-fit bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary px-5 py-3 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Book a Table ↗
          </Link>
        </div>
      )}
    </header>
  );
}
