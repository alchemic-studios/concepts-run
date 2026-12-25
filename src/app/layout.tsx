import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { THEME_FOUC_SCRIPT, WAJO_WIDGET } from "@concepts-run/kit";
import { ConceptsFooter } from "@concepts-run/kit/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteNavLinks } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Concepts — Interactive Engineering Guides & Learning Platform",
    template: "%s · Concepts",
  },
  description:
    "The central hub and shared platform for AI Concepts, Agentic Concepts, and Robotics Concepts — visual-first MDX guides, browser sandboxes, curated resources, and upcoming molab notebooks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navLinks = getSiteNavLinks();

  return (
    <html
      lang="en"
      data-concepts-site="hub"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_FOUC_SCRIPT }} />
        <script
          defer
          src={WAJO_WIDGET.src}
          data-wajo-widget={WAJO_WIDGET.widgetId}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <SiteHeader navLinks={navLinks} />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <ConceptsFooter
          site="hub"
          middleColumnTitle="Platform"
          middleColumnContent={
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#sites"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  Network Sites
                </Link>
              </li>
              <li>
                <Link
                  href="/notebooks"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  Notebooks (molab)
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  Platform Blog
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/alchemic-studios/concepts-kit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  @concepts-run/kit on GitHub
                </a>
              </li>
            </ul>
          }
        />
      </body>
    </html>
  );
}
