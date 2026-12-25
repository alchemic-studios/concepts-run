import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  CONCEPTS_SUBSITES,
  type ConceptsSiteId,
  type ConceptsSiteStatus,
} from "@concepts-run/kit";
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

const SITE_HIGHLIGHTS: Record<
  Exclude<ConceptsSiteId, "hub">,
  { stats: string; topics: string[] }
> = {
  robotics: {
    stats: "6 courses · 21 browser sandboxes · 31 notebooks",
    topics: ["Coordinate frames", "Kinematics & IK", "SLAM", "Robot AI"],
  },
  ai: {
    stats: "12 visual architecture guides · Curated resources",
    topics: ["Transformers", "Diffusion", "MoE & SSMs", "VLMs & VLAs"],
  },
  agentic: {
    stats: "5-course roadmap · Live Agent Loop lab",
    topics: ["Tool-use loops", "Context & memory", "Evals", "Multi-agent"],
  },
};

const LEARNING_CHAIN = [
  {
    step: "01",
    siteId: "ai" as const,
    domain: "aiconcepts.dev",
    url: "https://aiconcepts.dev",
    title: "Models & Representations",
    summary:
      "Start with how neural architectures encode images, language, and world dynamics — from CNNs and Transformers to Diffusion and VLAs.",
  },
  {
    step: "02",
    siteId: "agentic" as const,
    domain: "agenticconcepts.dev",
    url: "https://agenticconcepts.dev",
    title: "Reasoning, Tools & Control Loops",
    summary:
      "Put models inside feedback loops with tools, working memory, sandboxes, evaluation harnesses, and multi-agent coordination.",
  },
  {
    step: "03",
    siteId: "robotics" as const,
    domain: "roboticsconcepts.dev",
    url: "https://roboticsconcepts.dev",
    title: "Embodied Geometry & Physical Control",
    summary:
      "Ground intelligence in 3D space — coordinate frames, kinematics, dynamics, motion planning, perception, and modern robot policies.",
  },
];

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
    body: "Whether you are studying kinematics, attention heads, or tool-calling loops, every Concepts site shares the same calm editorial layout and theme system.",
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
              is a network of visual-first interactive guides for software
              engineers and curious builders — spanning AI architectures,
              agentic systems, and physical robotics.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#sites"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-opacity hover:opacity-90"
              >
                <span>Explore the network</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://roboticsconcepts.dev"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>Robotics Concepts</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://aiconcepts.dev"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>AI Concepts</span>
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
            Every site stands on its own domain with a signature accent and
            shared interactive primitives powered by{" "}
            <code className="rounded bg-[var(--surface-code)] px-1.5 py-0.5 font-mono text-xs">
              @concepts-run/kit
            </code>
            .
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CONCEPTS_SUBSITES.map((site) => {
            const status = STATUS_LABELS[site.status];
            const extra =
              SITE_HIGHLIGHTS[site.id as Exclude<ConceptsSiteId, "hub">];
            return (
              <a
                key={site.id}
                href={site.url}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-xs transition-all hover:border-[var(--border-strong)] hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className="h-1 w-full"
                  style={{ backgroundColor: site.accentVar }}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <ConceptsMark site={site.id} size="lg" />
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <div className="space-y-1">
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

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {extra.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {extra.stats}
                    </p>
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
                      <span>Open {site.shortName} guide</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        style={{ color: site.accentVar }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* How the domains connect */}
      <section
        id="map"
        className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)]/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
              The Big Picture
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              How the three guides fit together
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Modern intelligent systems stack three layers: learned models,
              agentic control loops, and physical embodiment. Jump in at any
              layer.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LEARNING_CHAIN.map((item) => (
              <a
                key={item.step}
                href={item.url}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[var(--brand-accent)]">
                      LAYER {item.step}
                    </span>
                    <ConceptsMark site={item.siteId} size="sm" />
                  </div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-accent)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.summary}
                  </p>
                </div>
                <p className="mt-5 font-mono text-xs text-[var(--ink-muted)]">
                  {item.domain} →
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section
        id="philosophy"
        className="border-t border-[var(--border-subtle)]"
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

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  Zero setup required
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  If you know basic Python or TypeScript, you already have
                  everything you need to explore every guide in the network.
                </p>
              </div>
            </div>
            <a
              href="https://roboticsconcepts.dev"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--brand-accent)] px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>Start learning</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
