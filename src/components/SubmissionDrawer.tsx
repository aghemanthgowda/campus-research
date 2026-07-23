"use client";

import { useEffect } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Mail,
  MessageSquareText,
  Tag,
  Users,
  X,
} from "lucide-react";
import type { Submission } from "@/lib/data";
import StatusBadge from "./StatusBadge";

export default function SubmissionDrawer({
  submission,
  onClose,
}: {
  submission: Submission | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!submission) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [submission, onClose]);

  if (!submission) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Submission details">
      <button
        aria-label="Close details"
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside className="fixed inset-y-0 right-0 flex w-full max-w-lg animate-[fade-in_0.3s_ease-out] flex-col border-l border-line bg-panel shadow-panel">
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-white/40">
                {submission.id}
              </span>
              <StatusBadge status={submission.status} />
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-white">
              {submission.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-lg p-2 text-white/50 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="grid grid-cols-2 gap-3">
            <Meta icon={<Users className="h-4 w-4" />} label="Lead author">
              {submission.author}
            </Meta>
            <Meta icon={<Tag className="h-4 w-4" />} label="Department">
              {submission.department}
            </Meta>
            <Meta icon={<Mail className="h-4 w-4" />} label="Contact">
              <span className="break-all">{submission.email}</span>
            </Meta>
            <Meta icon={<CalendarDays className="h-4 w-4" />} label="Submitted">
              {submission.submitted}
            </Meta>
          </div>

          <Section title="Abstract">
            <p className="text-sm leading-relaxed text-white/70">
              {submission.abstract}
            </p>
          </Section>

          <Section title="Authors">
            <div className="flex flex-wrap gap-2">
              {submission.coAuthors.map((a) => (
                <span
                  key={a}
                  className="rounded-lg border border-line bg-base px-2.5 py-1 text-xs text-white/70"
                >
                  {a}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Keywords">
            <div className="flex flex-wrap gap-2">
              {submission.keywords.map((k) => (
                <span
                  key={k}
                  className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent-soft ring-1 ring-inset ring-accent/20"
                >
                  {k}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Status timeline">
            <ol className="relative ml-1.5 space-y-4 border-l border-line pl-5">
              {submission.timeline.map((t) => (
                <li key={t.label} className="relative">
                  <span className="absolute -left-[27px] top-0.5 grid place-items-center">
                    {t.done ? (
                      <CheckCircle2 className="h-4 w-4 text-accent" />
                    ) : (
                      <Circle className="h-4 w-4 text-white/25" />
                    )}
                  </span>
                  <p
                    className={`text-sm font-medium ${
                      t.done ? "text-white" : "text-white/50"
                    }`}
                  >
                    {t.label}
                  </p>
                  <p className="text-xs text-white/40">{t.date}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Reviewer notes">
            <div className="rounded-xl border border-line bg-base p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-white/50">
                <MessageSquareText className="h-4 w-4 text-accent-soft" />
                {submission.reviewer}
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {submission.reviewerNotes}
              </p>
            </div>
          </Section>
        </div>

        <div className="border-t border-line px-6 py-4">
          <button
            onClick={onClose}
            className="w-full rounded-xl border border-line bg-panel2 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:text-white"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  );
}

function Meta({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-base px-3.5 py-3">
      <div className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/40">
        <span className="text-accent-soft">{icon}</span>
        {label}
      </div>
      <div className="text-sm font-medium text-white/85">{children}</div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6">
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-white/45">
        {title}
      </h3>
      {children}
    </div>
  );
}
