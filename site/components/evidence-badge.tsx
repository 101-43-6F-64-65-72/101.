import type { EvidenceStatus } from "@/content/projects/studentcenter/evidence";
const labels: Record<EvidenceStatus, string> = { verified: "✓ Verified", documented: "○ Documented", pending: "△ Pending" };
const styles: Record<EvidenceStatus, string> = { verified: "border-emerald-500/40 text-emerald-700 dark:text-emerald-300", documented: "border-sky-500/40 text-sky-700 dark:text-sky-300", pending: "border-amber-500/40 text-amber-700 dark:text-amber-300" };
export function EvidenceBadge({ status }: { status: EvidenceStatus }) { return <span className={`inline-flex rounded-full border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${styles[status]}`}>{labels[status]}</span>; }
