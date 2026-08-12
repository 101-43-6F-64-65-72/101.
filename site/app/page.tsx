import Link from "next/link";
import { ArrowUpRightIcon, CodeBracketIcon, SearchIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/content/projects";
import { docs } from "@/content/docs";

export default function Home() {
  const featuredProject = projects[0];

  return (
    <>
      <section className="border-b border-[var(--border)]">
        <div className="page-grid py-16 sm:py-24 lg:py-32">
          <div className="col-span-full lg:col-span-8">
            <p className="font-mono text-xs font-semibold tracking-widest uppercase text-[var(--accent)]">101 / developer collective</p>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-semibold tracking-[-0.045em] text-[var(--foreground)] sm:text-6xl lg:text-7xl">
              We turn curious ideas into useful digital systems.
            </h1>
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-[var(--muted)] sm:text-xl">
              A student developer team building thoughtful products, documenting the work, and learning in public.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link className="button-primary" href="/projects">
                Explore projects <ArrowUpRightIcon />
              </Link>
              <Link className="button-secondary" href="/docs">
                Read the docs
              </Link>
            </div>
          </div>
          <div className="col-span-full mt-12 lg:col-span-4 lg:mt-8">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)]">
              <div className="flex items-center justify-between font-mono text-xs text-[var(--muted)]">
                <span>STATUS</span><span className="flex items-center gap-2 text-[var(--foreground)]"><i className="h-2 w-2 rounded-full bg-emerald-500" /> BUILDING</span>
              </div>
              <div className="my-5 h-px bg-[var(--border)]" />
              <p className="font-mono text-sm leading-7 text-[var(--foreground)]">
                <span className="text-[var(--accent)]">$</span> collaboration over competition_<br />
                <span className="text-[var(--accent)]">$</span> ship, reflect, improve_
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="page-grid">
          <SectionHeading eyebrow="Selected work" title="Products with a point of view." href="/projects" linkLabel="All projects" />
          <article className="col-span-full mt-9 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--card-shadow)] transition-colors duration-200 hover:border-[var(--accent)] sm:p-8">
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold tracking-widest uppercase text-[var(--accent)]">{featuredProject.status}</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em]">{featuredProject.name}</h2>
                <p className="mt-3 text-lg leading-8 text-[var(--muted)]">{featuredProject.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {featuredProject.stack.map((item) => <li className="tag" key={item}>{item}</li>)}
                </ul>
              </div>
              <Link className="button-secondary shrink-0" href={`/projects/${featuredProject.slug}`}>View case study <ArrowUpRightIcon /></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface-muted)] py-16 sm:py-24">
        <div className="page-grid">
          <SectionHeading eyebrow="Open notebook" title="The reasoning behind the work." href="/docs" linkLabel="Browse documentation" />
          <div className="col-span-full mt-9 grid gap-4 md:grid-cols-3">
            {docs.slice(0, 3).map((doc) => (
              <Link key={doc.slug} href={`/docs/${doc.slug}`} className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-200 hover:border-[var(--accent)]">
                <CodeBracketIcon className="text-[var(--accent)]" />
                <h3 className="mt-8 font-mono text-sm font-medium text-[var(--foreground)]">{doc.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{doc.description}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[var(--foreground)]">Read note <ArrowUpRightIcon className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="page-grid">
          <div className="col-span-full rounded-2xl bg-[var(--ink)] px-6 py-10 text-[var(--paper)] sm:p-12">
            <SearchIcon className="text-[var(--accent-bright)]" />
            <h2 className="mt-7 max-w-2xl text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Everything we make, documented in one place.</h2>
            <p className="mt-3 max-w-xl text-[var(--paper-muted)]">Find project context, technical decisions, and the people behind 101.</p>
            <Link href="/search" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--paper)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-opacity hover:opacity-90">Search the platform <SearchIcon className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
