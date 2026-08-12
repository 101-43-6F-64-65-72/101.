"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { searchIndex } from "@/content/search";

export function SearchCommand({ triggerLabel = "Search" }: { triggerLabel?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape" && open) {
        event.preventDefault();
        close();
      }
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main-content");
    const header = document.querySelector("header");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    header?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    return () => {
      main?.removeAttribute("inert");
      header?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.body.style.overflow = "";
    };
  }, [open]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term
      ? searchIndex.filter((item) =>
          `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(term),
        )
      : searchIndex;
  }, [query]);

  const statusMessage = query
    ? `${results.length} result${results.length === 1 ? "" : "s"} found`
    : `${searchIndex.length} items available`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-[var(--border)] px-2.5 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
        aria-label="Open global search"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <SearchIcon className="h-4 w-4" />
        <span className="hidden sm:inline">{triggerLabel}</span>
        <kbd className="hidden rounded border border-[var(--border)] px-1 font-mono text-[10px] text-[var(--muted)] lg:inline">
          ⌘K
        </kbd>
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-50 bg-slate-950/45 p-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Global search"
          onMouseDown={close}
        >
          <div
            className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center border-b border-[var(--border)] px-4">
              <SearchIcon className="text-[var(--muted)]" />
              <label className="sr-only" htmlFor="command-search">
                Search all content
              </label>
              <input
                autoFocus
                id="command-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, docs, and team…"
                className="min-w-0 flex-1 bg-transparent px-3 py-4 outline-none placeholder:text-[var(--muted)]"
              />
              <button
                type="button"
                onClick={close}
                className="cursor-pointer p-2 text-[var(--muted)] hover:text-[var(--foreground)]"
                aria-label="Close search"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <p aria-live="polite" aria-atomic="true" className="sr-only">
              {statusMessage}
            </p>
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length ? (
                results.map((result) => (
                  <Link
                    key={result.route}
                    href={result.route}
                    onClick={close}
                    className="block rounded-lg px-3 py-3 transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-medium">{result.title}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                        {result.category}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--muted)]">{result.description}</p>
                    <p className="mt-2 font-mono text-xs text-[var(--muted)]">{result.route}</p>
                  </Link>
                ))
              ) : (
                <p className="px-3 py-8 text-center text-sm text-[var(--muted)]">No matching content yet.</p>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
