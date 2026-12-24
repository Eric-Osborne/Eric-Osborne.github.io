import type { ReactNode } from "react";
import Link from "next/link";
import { sources, type Entry, type Link as Point, type SourceKey } from "@/data/published";
import { site } from "@/data/site";

/** A link: inside the site it turns a page, outside it is a plain link. */
export function Go({ to }: { to: Point }) {
  return to.href.endsWith("/") && to.href.startsWith("/") ? (
    <Link href={to.href} className="text-link">
      {to.label}
    </Link>
  ) : (
    <a href={to.href} className="text-link">
      {to.label}
    </a>
  );
}

/** The quiet source line: which page, and the day it was read. */
export function Source({ from, note }: { from: readonly SourceKey[]; note?: string }) {
  return (
    <div className="source">
      {note ? <p className="source-note">{note}</p> : null}
      <p>
        From{" "}
        {from.map((key, i) => (
          <span key={key}>
            {i ? " and " : ""}
            <a href={sources[key].href} className="text-link">
              {sources[key].label}
            </a>
          </span>
        ))}
        , read {sources[from[0]].read}.
      </p>
    </div>
  );
}

/** One row of the open book: what he published on the left page, where it was read on the facing page. */
export function Row({ children, facing, kept = false }: { children: ReactNode; facing: ReactNode; kept?: boolean }) {
  return (
    <li className={kept ? "row row-kept" : "row"}>
      <div className="left">{children}</div>
      <div className="right">{facing}</div>
    </li>
  );
}

/** Lines of the index: the page's name is the link to it, then the page's own words, then the day it was read. */
export function Index({ entries, kept }: { entries: readonly Entry[]; kept?: string }) {
  return (
    <ul className="rows">
      {entries.map((entry) => (
        <Row key={entry.name} facing={<Source from={[entry.from]} />}>
          <h3>
            <a href={sources[entry.from].href} className="text-link">
              {entry.name}
            </a>
          </h3>
          {entry.words ? <p className="words">“{entry.words}”</p> : null}
          {entry.plain ? <p>{entry.plain}</p> : null}
          {entry.more ? (
            <p className="row-links">
              <Go to={entry.more} />
            </p>
          ) : null}
        </Row>
      ))}
      {kept ? <Kept line={kept} /> : null}
    </ul>
  );
}

/** A place no public page fills. It stays dotted until Eric Osborne fills it. */
export function Kept({ line }: { line: string }) {
  return (
    <Row kept facing={null}>
      <h3>{site.kept}</h3>
      <p>{line}</p>
    </Row>
  );
}

export function PageHead({ title, line }: { title: string; line: string }) {
  return (
    <header className="page-head">
      <h1>{title}</h1>
      <p className="lede">{line}</p>
    </header>
  );
}
