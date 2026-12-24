import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = { title: site.notFound.title };

/* A wrong address: the same quiet voice, the way back first, then the door. */
export default function NotFound() {
  const { title, line, back } = site.notFound;
  return (
    <div className="page-head">
      <h1>{title}</h1>
      <p className="lede">{line}</p>
      <p className="row-links">
        <Link href="/" className="text-link">
          {back}
        </Link>
      </p>
    </div>
  );
}
