import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FlaskConical,
  KeyRound,
  SlidersHorizontal,
  TerminalSquare,
} from "lucide-react";
import { CONCEPTS_SUBSITES, type ConceptsSiteId } from "@concepts-run/kit";
import { ConceptsMark } from "@concepts-run/kit/ui";
import { getPosts } from "@/lib/content";

const SITE_DETAILS: Record<
  Exclude<ConceptsSiteId, "hub">,
  { focus: string; resourceCount: number }
> = {
  robotics: {
    focus: "Kinematics · Dynamics · Planning · SLAM · Robot AI",
    resourceCount: 19,
  },
  ai: {
    focus: "Neural Nets · Attention · Transformers · Diffusion · VLMs",
    resourceCount: 24,
  },
  agentic: {
    focus: "Tool Loops · Context & Memory · Evals · Multi-Agent Systems",
    resourceCount: 18,
  },
};

const UPCOMING_FEATURES = [
  {
    icon: KeyRound,
    title: "Unified Sign-On",
    status: "Planned",
    description:
      "Sign in once on concepts.run to sync your reading progress, bookmarks, and completed tutorials seamlessly across AI, Agentic, and Robotics Concepts.",
  },
  {
    icon: FlaskConical,
    title: "marimo / molab Hub",
    status: "Planned",
    description:
      "Run and fork interactive, reactive Python notebooks directly in the browser — paired with guides across every Concepts site with zero local setup.",
  },
  {
    icon: SlidersHorizontal,
    title: "Interactive Browser Sandboxes",
    status: "In Progress",
    description:
      "Hands-on visual labs embedded directly inside tutorials so you can drag parameters, step through loops, and build intuition before diving into equations.",
  },
  {
    icon: Compass,
    title: "Cross-Domain Learning Paths",
    status: "Planned",
    description:
      "Structured paths connecting core AI architectures, agentic control loops, and embodied robotics into one continuous learning journey.",
  },
];

export default function HomePage() {
  const recentPosts = getPosts().slice(0, 3);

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
              <span>concepts.run · Interactive Learning Platform</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Visual-first guides for AI, agents, and robotics.
            </h1>

            <p className="text-lg leading-relaxed text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                concepts.run
              </strong>{" "}
              is the central home and upcoming learning platform for{" "}
              <strong className="font-medium text-[var(--ink-primary)]">
                AI Concepts
              </strong>
              ,{" "}
              <strong className="font-medium text-[var(--ink-primary)]">
                Agentic Concepts
              </strong>
              , and{" "}
              <strong className="font-medium text-[var(--ink-primary)]">
                Robotics Concepts
              </strong>{" "}
              — built to help engineers build real intuition through visuals,
              curated resources, and live code.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#sites"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-opacity hover:opacity-90"
              >
                <span>Explore the Sites</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/notebooks"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <TerminalSquare className="h-4 w-4" aria-hidden="true" />
                <span>marimo / molab Hub</span>
              </Link>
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
              Three focused domains, one home
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-secondary)]">
            Dive into any domain below — each site pairs plain-English visual
            explainers with a curated directory of external learning resources.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CONCEPTS_SUBSITES.map((site) => {
            const detail =
              SITE_DETAILS[site.id as Exclude<ConceptsSiteId, "hub">];
            return (
              <div
                key={site.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-xs transition-all hover:border-[var(--border-strong)] hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className="h-1 w-full"
                  style={{ backgroundColor: site.accentVar }}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <ConceptsMark site={site.id} size="lg" />
                      <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                        Live
                      </span>
                    </div>

                    <div className="space-y-1">
                      <a
                        href={site.url}
                        className="group inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight text-[var(--ink-primary)] hover:text-[var(--brand-accent)]"
                      >
                        <span>{site.name}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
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

                    <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {detail.focus}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs font-medium">
                    <a
                      href={site.url}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[var(--surface-subtle)] px-3 py-2 text-[var(--ink-primary)] transition-colors hover:bg-[var(--border-subtle)]"
                    >
                      <span>Open site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={`${site.url}/resources`}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    >
                      <span>Resources ({detail.resourceCount})</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Platform Features */}
      <section
        id="platform"
        className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)]/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
              On the Roadmap
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              What&apos;s coming to the Concepts platform
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              We&apos;re building concepts.run into a shared interactive layer
              for every site in the network — from single sign-on to runnable
              cloud notebooks.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {UPCOMING_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[var(--brand-accent)]/35 bg-[var(--brand-accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--brand-accent)]">
                      {feat.status}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {feat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* marimo / molab Hub Banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
                Upcoming · marimo / molab Hub
              </p>
              <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                Run live Python notebooks right alongside every concept
              </h3>
              <p className="max-w-2xl text-sm text-[var(--ink-secondary)]">
                Hosted reactive notebooks on concepts.run will let you launch,
                tweak, and fork real code from AI, Agentic, and Robotics
                Concepts without installing anything locally.
              </p>
            </div>
            <Link
              href="/notebooks"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--brand-accent)] px-4 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>Explore notebook plans</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Blog (only shown when posts exist) */}
      {recentPosts.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
                Platform Blog
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                Latest Updates
              </h2>
            </div>
            <Link
              href="/blog"
              className="font-mono text-xs text-[var(--brand-accent)] hover:underline"
            >
              All posts →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-xs transition-colors hover:border-[var(--border-strong)]"
              >
                <h3 className="text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-accent)]">
                  {post.title}
                </h3>
                {post.description && (
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    {post.description}
                  </p>
                )}
                <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
                  {post.date} · {post.readingMinutes} min read
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
