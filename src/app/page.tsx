import { ArrowUpRight, Compass, Cpu, Layers } from "lucide-react";
import { CONCEPTS_SUBSITES, type ConceptsSiteStatus } from "@concepts-run/kit";
import { ConceptsMark } from "@concepts-run/kit/ui";

const STATUS_LABELS: Record<
  ConceptsSiteStatus,
  { label: string; className: string }
> = {
  live: {
    label: "Live",
    className:
      "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  building: {
    label: "In Progress",
    className:
      "border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  },
  "coming-soon": {
    label: "Coming Soon",
    className:
      "border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]",
  },
};

const PILLARS = [
  {
    icon: Compass,
    title: "Visual intuition first",
    body: "Before a single matrix or framework API shows up, you see the mechanism move, drag parameters live, and feel how the system behaves.",
  },
  {
    icon: Cpu,
    title: "Zero-setup browser labs",
    body: "Every concept pairs an interactive sandbox in the browser with self-contained notebooks and code you can poke at immediately.",
  },
  {
    icon: Layers,
    title: "One shared learning grammar",
    body: "Whether you are studying kinematics, attention heads, or tool-calling loops, every Concepts site uses the same calm editorial layout and progress model.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-engineering-grid border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)] shadow-xs">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--brand-accent)]"
              />
              <span>concepts.run · Interactive Engineering Guides</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Build deep intuition for hard systems by playing with them.
            </h1>

            <p className="text-lg leading-relaxed text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                Concepts
              </strong>{" "}
              is a family of visual-first interactive curricula for software
              engineers and curious builders — spanning robotics, core AI, and
              agentic systems.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#sites"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-opacity hover:opacity-90"
              >
                Explore the guides
              </a>
              <a
                href="https://roboticsconcepts.dev"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>Start with Robotics Concepts</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Network Sites */}
      <section id="sites" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
              The Network
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Three domains, one shared craft
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-secondary)]">
            Each site stands on its own domain with a domain-specific accent and
            interactive sandboxes powered by{" "}
            <code className="rounded bg-[var(--surface-code)] px-1.5 py-0.5 font-mono text-xs">
              @concepts-run/kit
            </code>
            .
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CONCEPTS_SUBSITES.map((site) => {
            const status = STATUS_LABELS[site.status];
            return (
              <a
                key={site.id}
                href={site.url}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-xs transition-all hover:border-[var(--border-strong)] hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <ConceptsMark site={site.id} size="lg" />
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="flex items-center gap-1.5 text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
                      <span>{site.name}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                        aria-hidden="true"
                      />
                    </h3>
                    <p
                      className="font-mono text-xs font-medium"
                      style={{ color: site.accentVar }}
                    >
                      {site.domain}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {site.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-[var(--ink-primary)]">
                  <span>Open guide</span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: site.accentVar }}
                  />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Philosophy */}
      <section
        id="philosophy"
        className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)]/50"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
              Design Philosophy
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Visual intuition first — equations &amp; code right behind it
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
