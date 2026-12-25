"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConceptsHeader, type NavLinkItem } from "@concepts-run/kit/ui";

const NAV_LINKS: readonly NavLinkItem[] = [
  { href: "/#sites", label: "Network" },
  { href: "/#map", label: "How It Connects" },
  { href: "/#philosophy", label: "Philosophy" },
];

export function HubHeader() {
  const pathname = usePathname();
  return (
    <ConceptsHeader
      site="hub"
      navLinks={NAV_LINKS}
      currentPath={pathname}
      LinkComponent={Link}
    />
  );
}
