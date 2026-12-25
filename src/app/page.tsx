import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BookOpen,
  FlaskConical,
  FolderTree,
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

const PLATFORM_FEATURES = [
  {
    icon: Blocks,
    title: "MDX + Custom Interactive Labs",
    badge: "Live",
    description:
      "Every post is authored in MDX with shared editorial primitives (<Callout>, <SandboxFrame>, <QuickCheck>) and domain-specific browser sandboxes.",
  },
  {
    icon: FolderTree,
    title: "Subject & Sublabel Taxonomy",
    badge: "Live",
    description:
      "Labeling a post with a subject and optional sublabel automatically builds each site's navigation and structured topic pages.",
  },
  {
    icon: BookOpen,
    title: "Curated Resource Directories",
    badge: "Live",
    description:
      "Every domain site maintains a high-signal /resources directory pointing to the best external courses, textbooks, papers, and tools.",
  },
  {
    icon: FlaskConical,
    title: "Hosted molab Notebooks",
    badge: "Roadmap",
    description:
      "Soon, concepts.run will host reactive marimo / molab Python notebooks so readers can run, tweak, and fork real code right next to every concept with zero local setup.",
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
              <span>concepts.run · Network Hub &amp; Shared Platform</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Visual-first engineering guides — built on one shared platform.
            </h1>

            <p className="text-lg leading-relaxed text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                concepts.run
              </strong>{" "}
              is the central home and shared engine behind{" "}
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
              — pairing MDX explainers, interactive browser labs, curated
              resources, and upcoming runnable notebooks.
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
                <span>Notebooks Roadmap (molab)</span>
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
              Three focused domains, one consistent experience
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-secondary)]">
            Every site shares the same design grammar, MDX post engine, and
            curated resources layout — with its own domain accent and
            interactive components.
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

      {/* Platform & molab */}
      <section
        id="platform"
        className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)]/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
              The Platform
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              One shared toolkit powering every Concepts site
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              All sites share{" "}
              <code className="rounded bg-[var(--surface-code)] px-1.5 py-0.5 font-mono text-xs">
                @concepts-run/kit
              </code>{" "}
              for brand tokens, MDX components, subject navigation, and static
              delivery — with hosted interactive notebooks next on the roadmap.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PLATFORM_FEATURES.map((feat) => {
              const Icon = feat.icon;
              const isRoadmap = feat.badge === "Roadmap";
              return (
                <div
                  key={feat.title}
                  className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isRoadmap
                          ? "border-[var(--brand-accent)]/35 bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]"
                          : "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {feat.badge}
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

          {/* molab Callout Banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
                Coming to concepts.run
              </p>
              <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                Run interactive molab / marimo notebooks directly in your browser
              </h3>
              <p className="max-w-2xl text-sm text-[var(--ink-secondary)]">
                We&apos;re designing concepts.run to host reactive Python
                notebooks paired with posts across AI, Agentic, and Robotics
                Concepts — zero installs, instant sliders, real code.
              </p>
            </div>
            <Link
              href="/notebooks"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--brand-accent)] px-4 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>See notebook plans</span>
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
