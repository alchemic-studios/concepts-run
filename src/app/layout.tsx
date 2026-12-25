import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { THEME_FOUC_SCRIPT } from "@concepts-run/kit";
import { ConceptsFooter } from "@concepts-run/kit/ui";
import { HubHeader } from "@/components/HubHeader";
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
    "Interactive browser sandboxes, plain-English mental models, and runnable notebooks across robotics, AI, and agentic systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      </head>
      <body className="flex min-h-full flex-col">
        <HubHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <ConceptsFooter
          site="hub"
          middleColumnTitle="How Every Guide Works"
          middleColumnContent={
            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>Visual intuition first, equations second</li>
              <li>Live browser sandboxes with zero setup</li>
              <li>Self-contained Python &amp; TypeScript labs</li>
              <li>Plain-English definitions for every term</li>
            </ul>
          }
        />
      </body>
    </html>
  );
}
