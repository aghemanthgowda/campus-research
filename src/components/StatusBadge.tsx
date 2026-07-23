import type { SubmissionStatus } from "@/lib/data";

const STYLES: Record<SubmissionStatus, string> = {
  Submitted:
    "bg-slate-500/10 text-slate-300 ring-slate-400/20",
  "Under Review":
    "bg-amber-500/10 text-amber-300 ring-amber-400/25",
  Approved:
    "bg-emerald-500/10 text-emerald-300 ring-emerald-400/25",
  Revisions:
    "bg-rose-500/10 text-rose-300 ring-rose-400/25",
};

const DOT: Record<SubmissionStatus, string> = {
  Submitted: "bg-slate-400",
  "Under Review": "bg-amber-400",
  Approved: "bg-emerald-400",
  Revisions: "bg-rose-400",
};

export default function StatusBadge({
  status,
  className = "",
}: {
  status: SubmissionStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${STYLES[status]} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[status]}`} />
      {status}
    </span>
  );
}
