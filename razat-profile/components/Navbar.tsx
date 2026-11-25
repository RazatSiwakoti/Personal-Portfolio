// Navbar.tsx: the bar shown at the top of every page
// Colours come from globals.css (.navbar, .nav-logo, .nav-link)
import Link from "next/link";
import ThemeToggle from "./Themetoggle";

// All navbar links live here. Each href must match a section id in page.tsx
const NavLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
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
          {/* Links: gap-6 = 24px between each */}
          <ul className="flex gap-6">
            {NavLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="nav-link transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider: mx-8 = 32px each side (more space than between links) */}
          <span aria-hidden="true" className="mx-8 opacity-50">
            |
          </span>

          {/* Light/dark mode button */}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
