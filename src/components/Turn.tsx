"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

/** The foot of each page: the page before, and the page after, in the order of the bar. */
export default function Turn() {
  const path = usePathname().replace(/\/$/, "");
  const at = site.pages.findIndex((page) => page.href.replace(/\/$/, "") === path);
  if (at < 0) return null;
  const back = site.pages[at - 1];
  const next = site.pages[at + 1];
  return (
    <nav className="turn" aria-label="Turn the page">
      {back ? (
        <Link href={back.href} rel="prev">
          <span>Back to</span> {back.name}
        </Link>
      ) : null}
      {next ? (
        <Link href={next.href} rel="next">
          <span>Turn to</span> {next.name}
        </Link>
      ) : null}
    </nav>
  );
}
