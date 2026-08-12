"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { SearchCommand } from "@/components/search-command";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/docs", label: "Docs" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const nextLocale = pathname.startsWith("/id") ? "EN" : "ID";

  return (
    <header className="border-b border-[var(--border)] bg-[color:var(--background)]/95 backdrop-blur">
      <div className="page-grid h-16 items-center">
        <Link
          href="/"
          className="col-span-2 font-mono text-lg font-semibold tracking-[-.08em] sm:col-span-1"
          onClick={() => setOpen(false)}
        >
          101<span className="text-[var(--accent)]">.</span>
        </Link>
        <nav className="col-span-7 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${active(link.href) ? "bg-[var(--surface-muted)] text-[var(--foreground)]" : "text-[var(--muted)] hover:text-[var(--foreground)]"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="col-span-2 col-start-3 flex justify-end gap-2 sm:col-start-4 lg:col-span-4">
          <Link
            href={nextLocale === "ID" ? "/id" : "/en"}
            className="hidden h-9 items-center rounded-md border border-[var(--border)] px-2 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] sm:inline-flex"
            aria-label={`Switch language to ${nextLocale}`}
          >
            {nextLocale}
          </Link>
          <SearchCommand />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-primary-nav"
          >
            {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-primary-nav" className="border-t border-[var(--border)] px-4 py-3 lg:hidden" aria-label="Mobile primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${active(link.href) ? "bg-[var(--surface-muted)]" : "text-[var(--muted)]"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
