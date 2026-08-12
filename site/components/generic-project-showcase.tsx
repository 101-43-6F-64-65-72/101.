// components/generic-project-showcase.tsx
import Link from "next/link";
import { ArrowUpRightIcon, CodeBracketIcon } from "@/components/icons";
import { ProjectGallery } from "@/components/project-gallery";
import type { Project } from "@/content/projects/types";

export function GenericProjectShowcase({ project }: { project: Project }) {
  return (
    <>
      {/* Header Section */}
      <section className="border-b border-[var(--border)]">
        <div className="page-grid py-16 sm:py-24 lg:py-28">
          <div className="col-span-full lg:col-span-8">
            <p className="eyebrow">Project · {project.status}</p>
            <h1 className="mt-5 text-5xl font-semibold tracking-[-.06em] sm:text-7xl">{project.name}</h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-[var(--muted)] sm:text-2xl">{project.tagline}</p>
            <p className="mt-5 max-w-xl leading-7 text-[var(--muted)]">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span className="tag" key={item}>{item}</span>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              {project.links.documentation.href && (
                <Link href={project.links.documentation.href} className="button-primary">
                  Explore documentation <ArrowUpRightIcon />
                </Link>
              )}
              {project.links.live.href && (
                <Link href={project.links.live.href} className="button-secondary">
                  View project <ArrowUpRightIcon />
                </Link>
              )}
              {project.links.repository.href && (
                <Link href={project.links.repository.href} className="button-secondary">
                  View repository <ArrowUpRightIcon />
                </Link>
              )}
              {project.links.gallery.href && (
                <Link href={project.links.gallery.href} className="button-secondary">
                  View gallery <ArrowUpRightIcon />
                </Link>
              )}
            </div>
          </div>
          {/* Project cover image or placeholder could go here */}
          {/* For now, just a placeholder div */}
          <div className="col-span-full mt-12 lg:col-span-4 lg:mt-2">
             <div id="project-preview" className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--ink)] p-5 text-[var(--paper)] shadow-[var(--card-shadow)] flex items-center justify-center h-48">
                <span className="font-mono text-sm text-[var(--accent-bright)]">PROJECT COVER</span>
             </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      {project.overview && project.overview.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="page-grid">
            <div className="col-span-full lg:col-span-3">
              <p className="eyebrow">Project overview</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">At a glance</h2>
            </div>
            <div className="col-span-full mt-8 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:col-span-8 lg:col-start-5 lg:mt-0">
              {project.overview.map((item) => (
                <div className="bg-[var(--surface)] p-5" key={item.label}>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">{item.label}</p>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Feature Highlights Section */}
      {project.features && project.features.length > 0 && (
        <section className="border-y border-[var(--border)] bg-[var(--surface-muted)] py-16 sm:py-24">
          <div className="page-grid">
            <div className="col-span-full lg:col-span-4">
              <p className="eyebrow">Feature highlights</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">Key capabilities</h2>
            </div>
            <div className="col-span-full mt-8 grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:mt-0 lg:grid-cols-4">
              {project.features.map((feature, index) => (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]" key={feature}>
                  <span className="font-mono text-xs text-[var(--accent)]">0{index + 1}</span>
                  <h3 className="mt-8 font-medium">{feature}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technology Stack Section */}
      {project.technologies && project.technologies.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="page-grid">
            <div className="col-span-full lg:col-span-3">
              <p className="eyebrow">Technology stack</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">Built across the stack.</h2>
            </div>
            <div className="col-span-full mt-8 flex flex-wrap gap-2 lg:col-span-8 lg:col-start-5 lg:mt-0">
              {project.technologies.map((technology) => (
                <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-sm text-[var(--muted)]" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technical Highlights Section */}
      {project.technicalHighlights && project.technicalHighlights.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="page-grid">
            <div className="col-span-full lg:col-span-3">
              <p className="eyebrow">Technical highlights</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">Intentional engineering.</h2>
            </div>
            <div className="col-span-full mt-8 grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:col-start-5 lg:mt-0">
              {project.technicalHighlights.map((item) => (
                <div className="flex gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4" key={item}>
                  <CodeBracketIcon className="text-[var(--accent)]" />
                  <p className="text-sm font-medium leading-6">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Key Workflows Section */}
      {project.workflows && project.workflows.length > 0 && (
        <section className="border-y border-[var(--border)] bg-[var(--surface-muted)] py-16 sm:py-24">
          <div className="page-grid">
            <div className="col-span-full">
              <p className="eyebrow">Key workflows</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">Critical paths, made visible.</h2>
            </div>
            <div className="col-span-full mt-8 grid gap-4 lg:grid-cols-2">
              {project.workflows.map((workflow, workflowIndex) => (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5" key={workflowIndex}>
                  <div className="flex flex-wrap items-center gap-2">
                    {workflow.map((step, stepIndex) => (
                      <span className="flex items-center gap-2" key={step}>
                        <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1.5 font-mono text-xs text-[var(--foreground)]">{step}</span>
                        {stepIndex < workflow.length - 1 && <span aria-hidden="true" className="text-[var(--accent)]">→</span>}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Metrics Section */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="page-grid">
            <div className="col-span-full lg:col-span-3">
              <p className="eyebrow">Known scope</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">Signals, not invented numbers.</h2>
            </div>
            <div className="col-span-full mt-8 grid grid-cols-2 gap-3 lg:col-span-8 lg:col-start-5 lg:mt-0 lg:grid-cols-4">
              {project.metrics.map((metric) => (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-sm" key={metric}>
                  {metric}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="border-t border-[var(--border)] py-16 sm:py-24">
          <div className="page-grid">
            <div className="col-span-full">
              <p className="eyebrow">Product visuals</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">Curated gallery.</h2>
            </div>
            <div className="col-span-full mt-8">
              <ProjectGallery items={project.gallery} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
