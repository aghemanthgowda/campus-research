"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Copy, Loader2, Sparkles, X } from "lucide-react";
import { DEPARTMENTS } from "@/lib/data";

interface FormState {
  title: string;
  author: string;
  email: string;
  department: string;
  abstract: string;
  keywords: string;
}

const EMPTY: FormState = {
  title: "",
  author: "",
  email: "",
  department: "",
  abstract: "",
  keywords: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

export default function SubmitModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<"form" | "submitting" | "done">("form");
  const [submissionId, setSubmissionId] = useState("");
  const [copied, setCopied] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Deterministic ID counter seed so we never call Date.now() during render.
  const counterRef = useRef(287);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  // Reset a moment after close so the transition looks clean.
  useEffect(() => {
    if (open) return;
    const t = window.setTimeout(() => {
      setForm(EMPTY);
      setErrors({});
      setPhase("form");
      setSubmissionId("");
      setCopied(false);
    }, 250);
    return () => window.clearTimeout(t);
  }, [open]);

  if (!open) return null;

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.title.trim()) next.title = "A title is required.";
    else if (form.title.trim().length < 6)
      next.title = "Give the work a fuller title (min 6 characters).";
    if (!form.author.trim()) next.author = "Author name is required.";
    if (!form.email.trim()) next.email = "An email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (!form.department) next.department = "Choose a department.";
    if (!form.abstract.trim()) next.abstract = "An abstract is required.";
    else if (form.abstract.trim().length < 40)
      next.abstract = "The abstract should be at least 40 characters.";
    if (!form.keywords.trim()) next.keywords = "Add at least one keyword.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPhase("submitting");
    // Simulated client-side processing; ID derived from a stable counter.
    const seq = counterRef.current + form.title.length;
    const id = `CR-2026-${String(seq).padStart(4, "0")}`;
    window.setTimeout(() => {
      setSubmissionId(id);
      setPhase("done");
    }, 900);
  };

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(submissionId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Submit research"
    >
      <button
        aria-label="Close dialog"
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 my-auto w-full max-w-xl animate-scale-in rounded-2xl border border-line bg-panel shadow-panel">
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 ring-1 ring-inset ring-accent/25">
              <Sparkles className="h-5 w-5 text-accent-soft" />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Submit research
              </h2>
              <p className="text-sm text-white/50">
                Your submission is reviewed within 3 working days.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-white/50 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {phase === "done" ? (
          <div className="px-6 py-10 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500/10 ring-1 ring-inset ring-emerald-400/30">
              <CheckCircle2 className="h-9 w-9 text-emerald-400" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-white">
              Submission received
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-white/60">
              Thank you, {form.author.split(" ")[0] || "researcher"}. Your work
              has entered the desk-screen queue. Track its progress with the ID
              below.
            </p>
            <div className="mx-auto mt-6 flex max-w-xs items-center justify-between gap-3 rounded-xl border border-line bg-base px-4 py-3">
              <div className="text-left">
                <p className="text-[11px] uppercase tracking-wider text-white/40">
                  Tracking ID
                </p>
                <p className="font-mono text-base font-semibold text-accent-soft">
                  {submissionId}
                </p>
              </div>
              <button
                onClick={copyId}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel2 px-3 py-2 text-xs font-medium text-white/80 transition hover:border-accent/40 hover:text-white"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="mt-7 flex justify-center gap-3">
              <button
                onClick={onClose}
                className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-deep"
              >
                Done
              </button>
              <button
                onClick={() => {
                  setForm(EMPTY);
                  setErrors({});
                  setPhase("form");
                  setSubmissionId("");
                }}
                className="rounded-xl border border-line bg-panel2 px-5 py-2.5 text-sm font-semibold text-white/80 transition hover:text-white"
              >
                Submit another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="px-6 py-6">
            <div className="grid gap-5">
              <Field label="Research title" error={errors.title} htmlFor="f-title">
                <input
                  ref={firstFieldRef}
                  id="f-title"
                  value={form.title}
                  onChange={(e) => update("title", e.target.value)}
                  placeholder="e.g. Attention-Guided Graph Networks for…"
                  className={inputCls(!!errors.title)}
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Author name" error={errors.author} htmlFor="f-author">
                  <input
                    id="f-author"
                    value={form.author}
                    onChange={(e) => update("author", e.target.value)}
                    placeholder="Full name"
                    className={inputCls(!!errors.author)}
                  />
                </Field>
                <Field label="Email" error={errors.email} htmlFor="f-email">
                  <input
                    id="f-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@campus.edu"
                    className={inputCls(!!errors.email)}
                  />
                </Field>
              </div>

              <Field
                label="Department"
                error={errors.department}
                htmlFor="f-dept"
              >
                <select
                  id="f-dept"
                  value={form.department}
                  onChange={(e) => update("department", e.target.value)}
                  className={`${inputCls(!!errors.department)} appearance-none bg-[length:16px] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23808088' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
                  }}
                >
                  <option value="" disabled>
                    Select a department
                  </option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Abstract" error={errors.abstract} htmlFor="f-abstract">
                <textarea
                  id="f-abstract"
                  value={form.abstract}
                  onChange={(e) => update("abstract", e.target.value)}
                  rows={4}
                  placeholder="Summarize the objective, method and key result…"
                  className={`${inputCls(!!errors.abstract)} resize-none`}
                />
              </Field>

              <Field
                label="Keywords"
                hint="Comma separated"
                error={errors.keywords}
                htmlFor="f-keywords"
              >
                <input
                  id="f-keywords"
                  value={form.keywords}
                  onChange={(e) => update("keywords", e.target.value)}
                  placeholder="machine learning, genomics, optimization"
                  className={inputCls(!!errors.keywords)}
                />
              </Field>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-line bg-panel2 px-5 py-2.5 text-sm font-semibold text-white/70 transition hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={phase === "submitting"}
                className="inline-flex min-w-[9rem] items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-deep disabled:opacity-70"
              >
                {phase === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit for review"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function inputCls(hasError: boolean) {
  return `w-full rounded-xl border bg-base px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 transition focus:outline-none focus:ring-2 focus:ring-accent/40 ${
    hasError ? "border-rose-500/60" : "border-line focus:border-accent/50"
  }`;
}

function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={htmlFor} className="text-sm font-medium text-white/80">
          {label}
        </label>
        {hint && <span className="text-xs text-white/35">{hint}</span>}
      </div>
      {children}
      {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
    </div>
  );
}
