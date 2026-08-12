import Link from "next/link";
import Image from "next/image";
import { EvidenceBadge } from "@/components/evidence-badge";
import { studentCenterAssets } from "@/content/projects/studentcenter/assets";
import {
  beforeAfterSections,
  caseStudySections,
  deploymentEvidence,
  engineeringDecisions,
  studentCenterEvidence,
  testingEvidence,
  type EvidenceItem,
  type EvidenceStatus,
} from "@/content/projects/studentcenter/evidence";

const deployStatus = (status: "Verified" | "Configured" | "Not provided"): EvidenceStatus =>
  status === "Verified" ? "verified" : status === "Configured" ? "documented" : "pending";

const contextualEvidenceLabels: Partial<Record<string, readonly string[]>> = {
  api: ["API endpoint inventory", "Backend source inventory"],
  database: ["Database schema evidence", "Backend source inventory"],
  gallery: ["Team and gallery"],
};

function EvidenceStatusPanel({ title, items }: { title: string; items: readonly EvidenceItem[] }) {
  if (!items.length) return null;

  return (
    <section className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
      <p className="eyebrow">{title}</p>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div
            className="flex flex-col gap-2 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0"
            key={item.label}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium">{item.label}</p>
              <EvidenceBadge status={item.status} />
            </div>
            <p className="text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
            <p className="font-mono text-xs text-[var(--muted)]">Source: {item.source}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function DocVisualEvidence({ docSlug }: { docSlug: string }) {
  const docAssets = studentCenterAssets.filter((asset) => {
    if (docSlug === "database") {
      return asset.docSlug === "database";
    }
    if (docSlug === "security") {
      return asset.docSlug === "security" || asset.id === "sc-shot-profil-admin";
    }
    if (docSlug === "algorithms") {
      return ["sc-shot-panel-admin-bookingfasilitas", "sc-shot-panel-guru-monitoringosis"].includes(asset.id);
    }
    if (docSlug === "features") {
      return ["sc-shot-pemilos", "sc-shot-mading", "sc-shot-ekstrakurikuler", "sc-shot-fasilitas"].includes(asset.id);
    }
    return asset.docSlug === docSlug;
  });

  if (!docAssets.length) return null;

  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Visual evidence captures</p>
          <h2 className="mt-1 text-xl font-semibold tracking-[-.03em]">Verified UI captures for {docSlug}</h2>
        </div>
        <Link href="/projects/studentcenter/gallery" className="font-mono text-xs font-medium text-[var(--accent)] hover:underline">
          View full gallery ({studentCenterAssets.length} assets) →
        </Link>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {docAssets.map((asset) => (
          <figure key={asset.id} className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-muted)]">
              <Image
                src={asset.src}
                alt={asset.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <figcaption className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-[var(--foreground)]">{asset.title}</p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] bg-[var(--surface-muted)] px-2 py-0.5 rounded border border-[var(--border)]">Verified UI</span>
              </div>
              {asset.caption && <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{asset.caption}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


export function StudentCenterEvidence({ docSlug }: { docSlug: string }) {
  const contextualLabels = contextualEvidenceLabels[docSlug];

  return (
    <>
      <DocVisualEvidence docSlug={docSlug} />

      {contextualLabels && (
        <EvidenceStatusPanel title="Evidence status" items={studentCenterEvidence.filter((item) => contextualLabels.includes(item.label))} />
      )}

      {docSlug === "overview" && (
        <>
          <section className="mt-12">
            <p className="eyebrow">Evidence-based case study</p>
            <div className="mt-5 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {caseStudySections.map((section) => (
                <section className="p-5" key={section.title}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-medium">{section.title}</h2>
                    <EvidenceBadge status={section.status} />
                  </div>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{section.text}</p>
                </section>
              ))}
            </div>
          </section>
          <section className="mt-12">
            <p className="eyebrow">Before / after</p>
            <div className="mt-5 space-y-3">
              {beforeAfterSections.map((section) => (
                <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5" key={section.workflow}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-medium">{section.workflow}</h2>
                    <EvidenceBadge status={section.status} />
                  </div>
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">Before</dt>
                      <dd className="mt-1 leading-6 text-[var(--muted)]">{section.before}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">StudentCenter</dt>
                      <dd className="mt-1 leading-6 text-[var(--muted)]">{section.after}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {docSlug === "architecture" && (
        <section className="mt-12">
          <p className="eyebrow">Why we chose this</p>
          <div className="mt-5 space-y-3">
            {engineeringDecisions.map(([decision, reason, tradeoff]) => (
              <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5" key={decision}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-medium">{decision}</h2>
                  <EvidenceBadge status="documented" />
                </div>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">Reason</dt>
                    <dd className="mt-1 leading-6 text-[var(--muted)]">{reason}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">Trade-off</dt>
                    <dd className="mt-1 leading-6 text-[var(--muted)]">{tradeoff}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
      )}

      {docSlug === "testing" && (
        <section className="mt-12">
          <p className="eyebrow">Testing evidence</p>
          <div className="mt-5 space-y-3">
            {testingEvidence.map((item) => (
              <article
                className="flex flex-col gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-start sm:justify-between"
                key={item.label}
              >
                <div>
                  <h2 className="text-sm font-medium">{item.label}</h2>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
                  <p className="mt-2 font-mono text-xs text-[var(--muted)]">Source: {item.source}</p>
                </div>
                <EvidenceBadge status={item.status} />
              </article>
            ))}
          </div>
        </section>
      )}

      {docSlug === "deployment" && (
        <section className="mt-12">
          <p className="eyebrow">Deployment evidence</p>
          <div className="mt-5 space-y-3">
            {deploymentEvidence.map((item) => (
              <article
                className="flex flex-col gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-start sm:justify-between"
                key={item.area}
              >
                <div>
                  <h2 className="text-sm font-medium">
                    {item.area} — {item.target}
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.evidence}</p>
                </div>
                <EvidenceBadge status={deployStatus(item.status)} />
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export const studentCenterEvidenceDocSlugs = [
  "overview",
  "features",
  "architecture",
  "api",
  "database",
  "storage",
  "security",
  "authentication",
  "algorithms",
  "deployment",
  "testing",
  "gallery",
] as const;

