import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="page-grid py-8 text-sm">
        <p className="col-span-full text-[var(--muted)] sm:col-span-2">
          © {new Date().getFullYear()} 101. Built with curiosity.
        </p>
        <nav
          aria-label="Footer"
          className="col-span-full mt-4 flex gap-5 sm:col-span-2 sm:col-start-3 sm:mt-0 sm:justify-end lg:col-span-4 lg:col-start-9"
        >
          <Link href="/projects" className="text-[var(--muted)] hover:text-[var(--foreground)]">
            Projects
          </Link>
          <Link href="/team" className="text-[var(--muted)] hover:text-[var(--foreground)]">
            Team
          </Link>
          <Link href="/docs" className="text-[var(--muted)] hover:text-[var(--foreground)]">
            Docs
          </Link>
        </nav>
      </div>
    </footer>
  );
}
