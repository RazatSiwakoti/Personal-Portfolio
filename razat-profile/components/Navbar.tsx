"use client";

// Navbar.tsx: the bar shown at the top of every page
// Colours come from globals.css (.navbar, .nav-logo, .nav-link)
// Phone (under 640px): links move into a dropdown opened by the menu button
import Link from "next/link";
import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import ThemeToggle from "./Themetoggle";

// All navbar links live here. Experience, Projects and Certificates open their own pages;
// Contact scrolls to the contact section on the home page
const NavLinks = [
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Certificates", href: "/certificates" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // phone menu open?

  return (
    // sticky top-0 z-50 = stays at the top while scrolling, above other content
    <header className="navbar sticky top-0 z-50">
      {/* justify-between: logo on the far left, everything else on the far right */}
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Name logo */}
        <Link href="/" className="nav-logo text-lg font-bold">
          RS
        </Link>

        {/* Right side: links, divider and toggle grouped together */}
        <div className="flex items-center text-sm">
          {/* Links: gap-6 = 24px between each. Hidden on phones (shown in the dropdown instead) */}
          <ul className="hidden gap-6 sm:flex">
            {NavLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="nav-link transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider: mx-8 = 32px each side (more space than between links) */}
          <span aria-hidden="true" className="mx-8 hidden opacity-50 sm:inline">
            |
          </span>

          {/* Light/dark mode button */}
          <ThemeToggle />

          {/* Phone only: menu button */}
          <button
            type="button"
            className="nav-link ml-5 p-1 sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <FaXmark className="h-5 w-5" />
            ) : (
              <FaBars className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Phone only: dropdown links. Tapping a link closes the menu */}
      {open && (
        <ul
          id="mobile-menu"
          className="flex flex-col gap-1 px-6 pb-4 text-base sm:hidden"
        >
          {NavLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="nav-link block py-2"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
