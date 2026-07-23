"use client";

import { useState } from "react";
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  GraduationCap,
  ScanSearch,
  Users2,
} from "lucide-react";
import {
  DEPARTMENT_CARDS,
  STATS,
  WORKFLOW,
  type Submission,
} from "@/lib/data";
import Logo from "./Logo";
import Dashboard from "./Dashboard";
import SubmitModal from "./SubmitModal";
import SubmissionDrawer from "./SubmissionDrawer";

const WORKFLOW_ICONS = [FileText, ScanSearch, Users2, ClipboardCheck];

export default function HomeClient() {
  const [submitOpen, setSubmitOpen] = useState(false);
  const [selected, setSelected] = useState<Submission | null>(null);

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-base/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" aria-label="Campus Research home">
            <Logo />
          </a>
          <nav className="hidden items-center gap-7 text-sm text-white/60 md:flex">
            <a href="#dashboard" className="transition hover:text-white">
              Submissions
            </a>
            <a href="#workflow" className="transition hover:text-white">
              How it works
            </a>
            <a href="#departments" className="transition hover:text-white">
              Departments
            </a>
          </nav>
          <button
            onClick={() => setSubmitOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-accent-deep"
          >
            Submit research
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
          <div
            className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-16 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-medium text-white/70">
                <GraduationCap className="h-4 w-4 text-accent-soft" />
                Trusted across 12 university departments
              </div>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl">
                Where campus research
                <br className="hidden sm:block" />{" "}
                <span className="text-gradient">gets reviewed right.</span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base text-white/60 sm:text-lg">
                A single premium portal for students to submit projects and
                papers, and for faculty to screen, peer-review and approve them —
                with full transparency at every step.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  onClick={() => setSubmitOpen(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-accent-deep sm:w-auto"
                >
                  Submit research
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#dashboard"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-panel px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-accent/40 hover:text-white sm:w-auto"
                >
                  Explore submissions
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-line bg-panel p-5 text-center sm:text-left"
                >
                  <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/80">
                    {s.label}
                  </p>
                  <p className="text-xs text-white/40">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard */}
        <Dashboard onSelect={setSelected} />

        {/* Workflow */}
        <section
          id="workflow"
          className="border-t border-line/60 bg-panel/30"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-white/60">
                <ScanSearch className="h-3.5 w-3.5 text-accent-soft" />
                The review pipeline
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                How it works
              </h2>
              <p className="mt-2 text-sm text-white/55">
                Every submission moves through four transparent stages, from
                upload to final decision.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW.map((w, i) => {
                const Icon = WORKFLOW_ICONS[i];
                return (
                  <div
                    key={w.step}
                    className="relative rounded-2xl border border-line bg-panel p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 ring-1 ring-inset ring-accent/25">
                        <Icon className="h-5 w-5 text-accent-soft" />
                      </span>
                      <span className="font-mono text-sm text-white/25">
                        {w.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {w.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                      {w.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Departments */}
        <section id="departments" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-white/60">
                <Users2 className="h-3.5 w-3.5 text-accent-soft" />
                Participating faculties
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Departments overview
              </h2>
              <p className="mt-2 text-sm text-white/55">
                Active submissions and the faculty lead coordinating review for
                each department.
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENT_CARDS.map((d) => (
              <div
                key={d.name}
                className="group rounded-2xl border border-line bg-panel p-5 transition hover:border-accent/30"
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {d.name}
                  </h3>
                  <span className="rounded-lg bg-accent/10 px-2 py-1 text-xs font-semibold text-accent-soft ring-1 ring-inset ring-accent/20">
                    {d.count}
                  </span>
                </div>
                <p className="mt-3 text-sm text-white/50">
                  Faculty lead ·{" "}
                  <span className="text-white/75">{d.lead}</span>
                </p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-base">
                  <div
                    className="h-full rounded-full bg-accent/70"
                    style={{ width: `${Math.min(100, d.count)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA band */}
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-panel px-6 py-12 text-center sm:px-12">
            <div
              className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[110px]"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Ready to put your work forward?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-white/60">
                Submissions are reviewed within three working days. Start your
                submission and track it end to end.
              </p>
              <button
                onClick={() => setSubmitOpen(true)}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-accent-deep"
              >
                Submit research
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line/70 bg-base">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
          <Logo />
          <p className="text-center text-sm text-white/45 sm:text-right">
            © 2026 Campus Research · A Nexum Projects build
          </p>
        </div>
      </footer>

      <SubmitModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
      <SubmissionDrawer
        submission={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
