"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import {
  DEPARTMENTS,
  STATUSES,
  SUBMISSIONS,
  type Submission,
} from "@/lib/data";
import StatusBadge from "./StatusBadge";

export default function Dashboard({
  onSelect,
}: {
  onSelect: (s: Submission) => void;
}) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUBMISSIONS.filter((s) => {
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q);
      const matchesDept = dept === "all" || s.department === dept;
      const matchesStatus = status === "all" || s.status === status;
      return matchesQuery && matchesDept && matchesStatus;
    });
  }, [query, dept, status]);

  const reset = () => {
    setQuery("");
    setDept("all");
    setStatus("all");
  };

  const hasFilters = query !== "" || dept !== "all" || status !== "all";

  return (
    <section id="dashboard" className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-white/60">
            <SlidersHorizontal className="h-3.5 w-3.5 text-accent-soft" />
            Live submissions
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Submissions dashboard
          </h2>
          <p className="mt-2 max-w-xl text-sm text-white/55">
            Search, filter and open any submission to review its abstract,
            timeline and reviewer notes.
          </p>
        </div>
        <p className="text-sm text-white/45">
          <span className="font-semibold text-white">{filtered.length}</span> of{" "}
          {SUBMISSIONS.length} shown
        </p>
      </div>

      {/* Controls */}
      <div className="mt-7 grid gap-3 rounded-2xl border border-line bg-panel p-3 sm:grid-cols-[1fr_auto_auto] sm:items-center">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or author…"
            aria-label="Search submissions"
            className="w-full rounded-xl border border-line bg-base py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/30 transition focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </div>
        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          aria-label="Filter by department"
          className="rounded-xl border border-line bg-base px-3 py-2.5 text-sm text-white/80 transition focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
        >
          <option value="all">All departments</option>
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
          className="rounded-xl border border-line bg-base px-3 py-2.5 text-sm text-white/80 transition focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Table (md+) */}
      <div className="mt-4 hidden overflow-hidden rounded-2xl border border-line bg-panel md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wider text-white/40">
              <th className="px-5 py-3 font-medium">Title</th>
              <th className="px-5 py-3 font-medium">Author</th>
              <th className="px-5 py-3 font-medium">Department</th>
              <th className="px-5 py-3 font-medium">Submitted</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.id}
                onClick={() => onSelect(s)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(s);
                  }
                }}
                className="group cursor-pointer border-b border-line/60 transition last:border-0 hover:bg-white/[0.025] focus:bg-white/[0.025] focus:outline-none"
              >
                <td className="max-w-sm px-5 py-4">
                  <p className="line-clamp-1 font-medium text-white/90 group-hover:text-white">
                    {s.title}
                  </p>
                  <p className="font-mono text-xs text-white/35">{s.id}</p>
                </td>
                <td className="px-5 py-4 text-white/70">{s.author}</td>
                <td className="px-5 py-4">
                  <span className="rounded-lg border border-line bg-base px-2 py-1 text-xs text-white/60">
                    {s.department}
                  </span>
                </td>
                <td className="px-5 py-4 text-white/55">{s.submitted}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={s.status} />
                </td>
                <td className="px-5 py-4 text-right">
                  <ArrowUpRight className="ml-auto h-4 w-4 text-white/25 transition group-hover:text-accent-soft" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <EmptyState onReset={reset} />}
      </div>

      {/* Cards (mobile) */}
      <div className="mt-4 grid gap-3 md:hidden">
        {filtered.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s)}
            className="rounded-2xl border border-line bg-panel p-4 text-left transition hover:border-accent/30"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium leading-snug text-white">{s.title}</p>
              <StatusBadge status={s.status} className="shrink-0" />
            </div>
            <p className="mt-2 text-sm text-white/60">{s.author}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-white/40">
              <span className="rounded-lg border border-line bg-base px-2 py-1 text-white/60">
                {s.department}
              </span>
              <span>{s.submitted}</span>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-line bg-panel">
            <EmptyState onReset={reset} />
          </div>
        )}
      </div>

      {hasFilters && filtered.length > 0 && (
        <div className="mt-4 text-center">
          <button
            onClick={reset}
            className="text-sm font-medium text-accent-soft transition hover:text-accent"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="px-6 py-16 text-center">
      <p className="font-display text-lg font-semibold text-white">
        No submissions match
      </p>
      <p className="mx-auto mt-1.5 max-w-xs text-sm text-white/50">
        Try a different search term or clear the active filters.
      </p>
      <button
        onClick={onReset}
        className="mt-5 rounded-xl border border-line bg-panel2 px-4 py-2 text-sm font-semibold text-white/80 transition hover:text-white"
      >
        Clear filters
      </button>
    </div>
  );
}
