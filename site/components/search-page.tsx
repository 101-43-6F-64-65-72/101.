"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRightIcon, SearchIcon } from "@/components/icons";
import { searchIndex } from "@/content/search";

export function SearchPageClient() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term
      ? searchIndex.filter((item) =>
          `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(term),
        )
      : [];
  }, [query]);

  const statusMessage = query
    ? results.length
      ? `${results.length} result${results.length === 1 ? "" : "s"} found`
      : `No results found for "${query}"`
    : "Enter a search term";

  return (
    <div className="page-grid py-16 sm:py-24">
      <div className="col-span-full lg:col-span-8">
        <p className="eyebrow">Global search</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Find your way through 101.</h1>
        <label
          className="mt-10 flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--card-shadow)]"
          htmlFor="site-search"
        >
          <SearchIcon className="m-3 text-[var(--muted)]" />
          <input
            autoFocus
            id="site-search"
            name="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder="Search projects, people, and docs…"
            className="min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:text-[var(--muted)]"
          />
        </label>
        <p className="mt-4 text-sm text-[var(--muted)]">Press Ctrl/Cmd + K anytime to open search.</p>
        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {statusMessage}
        </p>
        <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {query &&
            results.map((result) => (
              <Link
                key={result.route}
                className="group flex items-center justify-between gap-5 py-5"
                href={result.route}
              >
                <span>
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                    {result.category}
                  </span>
                  <span className="mt-1 block font-medium">{result.title}</span>
                  <span className="mt-1 block text-sm text-[var(--muted)]">{result.description}</span>
                  <span className="mt-2 block font-mono text-xs text-[var(--muted)]">{result.route}</span>
                </span>
                <ArrowUpRightIcon className="group-hover:text-[var(--accent)]" />
              </Link>
            ))}
          {query && !results.length ? (
            <p className="py-8 text-sm text-[var(--muted)]" role="status">
              No results found for “{query}”.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
