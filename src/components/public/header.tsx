"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  // ponytail: hide on admin routes — header is public-facing only
  if (pathname.startsWith("/admin")) return null;

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    // selain itu: biarkan Link navigasi client-side ke "/"
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-black/50 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          onClick={handleLogoClick}
          className="cursor-pointer text-[20px] font-semibold leading-[28px] tracking-tight"
        >
          {PROFILE.navName}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-mono text-[13px] font-medium text-muted-foreground transition-colors duration-150 hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#contact">Contact Me</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
