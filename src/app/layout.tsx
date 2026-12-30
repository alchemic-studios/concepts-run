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
    default: "Concepts — Visual-First Interactive Engineering Guides",
    template: "%s · Concepts",
  },
  description:
    "The central hub for AI Concepts, Agentic Concepts, and Robotics Concepts — visual-first guides, browser sandboxes, and curated learning resources.",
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
        <link
          rel="alternate"
          type="text/plain"
          title="llms.txt"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="application/json"
          title="AI Agent Index"
          href="/agent/index.json"
        />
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
          middleColumnTitle="Explore"
          middleColumnContent={
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#sites"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  Concepts Sites
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/glossary"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  Glossary
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/alchemic-studios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                >
                  Alchemic Studios on GitHub
                </a>
              </li>
            </ul>
          }
        />
      </body>
    </html>
  );
}
