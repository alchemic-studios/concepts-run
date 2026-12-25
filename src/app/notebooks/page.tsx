import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cpu, FlaskConical, Play, Share2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Notebooks (molab)",
  description:
    "Upcoming hosted marimo / molab interactive Python notebooks on concepts.run for AI, Agentic, and Robotics Concepts.",
};

const CAPABILITIES = [
  {
    icon: Play,
    title: "Zero-setup execution",
    body: "Launch reactive Python notebooks straight from any post on aiconcepts.dev, agenticconcepts.dev, or roboticsconcepts.dev — no local Python environment required.",
  },
  {
    icon: Cpu,
    title: "Reactive cells & live controls",
    body: "Built around marimo / molab so changing a parameter slider, matrix, or prompt updates plots and outputs deterministically with no hidden stale state.",
  },
  {
    icon: Share2,
    title: "Forkable & Git-native",
    body: "Every notebook is stored as clean, readable Python source right alongside the MDX post so you can inspect diffs, download, or run locally.",
  },
];

export default function NotebooksPage() {
  return (
    <div>
      <section className="bg-engineering-grid border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--brand-accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to concepts.run</span>
          </Link>

          <div className="mt-6 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-accent)]/35 bg-[var(--brand-accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--brand-accent)]">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Platform Roadmap · molab / marimo</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Interactive Notebooks on concepts.run
            </h1>

            <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
              Visual intuition in the browser is step one. Step two is running
              and modifying the real Python code behind it. We&apos;re building
              hosted{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                molab / marimo
              </strong>{" "}
              notebook support directly into the Concepts platform so every
              concept site can embed and launch live notebooks from{" "}
              <code className="rounded bg-[var(--surface-code)] px-1.5 py-0.5 font-mono text-xs">
                concepts.run
              </code>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-xs"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
