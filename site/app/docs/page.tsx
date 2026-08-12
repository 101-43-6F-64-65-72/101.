import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { docs } from "@/content/docs";
import { defaultTwitter, withOpenGraph } from "@/lib/site-metadata";

export const metadata = {
  title: "Documentation",
  description: "Notes and references from 101 projects, organized so the context travels with the work.",
  alternates: { canonical: "/docs" },
  openGraph: withOpenGraph(
    "Documentation — 101",
    "Notes and references from 101 projects, organized so the context travels with the work.",
  ),
  twitter: {
    ...defaultTwitter,
    title: "Documentation — 101",
    description: "Notes and references from 101 projects, organized so the context travels with the work.",
  },
};

export default function DocsPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="page-grid">
        <div className="col-span-full lg:col-span-8">
          <p className="eyebrow">Documentation</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Work, explained clearly.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Notes and references from our projects, organized so the context travels with the work.
          </p>
        </div>
        <div className="col-span-full mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {docs.map((doc) => (
            <Link
              className="group flex items-center justify-between gap-5 py-5 transition-colors hover:text-[var(--accent)]"
              href={`/docs/${doc.slug}`}
              key={doc.slug}
            >
              <span>
                <span className="font-mono text-xs text-[var(--muted)]">{doc.category}</span>
                <span className="mt-1 block font-medium">{doc.title}</span>
                <span className="mt-1 block text-sm text-[var(--muted)]">{doc.description}</span>
              </span>
              <ArrowUpRightIcon />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
