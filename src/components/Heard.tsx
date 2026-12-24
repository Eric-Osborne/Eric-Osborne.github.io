"use client";

import { useState } from "react";
import { appearances } from "@/data/published";

const KINDS = ["All", "Podcast", "Press"] as const;
const NAMES = { All: "All", Podcast: "Podcasts", Press: "Press" } as const;

/** The shows and press his speaking page lists, with a choice of kind. Without scripts the whole list stands. */
export default function Heard() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const shown = appearances.filter((item) => kind === "All" || item.kind === kind);
  return (
    <>
      <div className="tools" role="group" aria-label="Show">
        {KINDS.map((name) => (
          <button key={name} type="button" aria-pressed={kind === name} onClick={() => setKind(name)}>
            {NAMES[name]}
          </button>
        ))}
        <span role="status">{shown.length} shown</span>
      </div>
      <ul className="heard">
        {shown.map((item) => (
          <li key={`${item.year}-${item.show}`}>
            <span className="when">{item.year}</span>
            <span>
              {item.href ? (
                <a href={item.href} className="text-link">
                  {item.show}
                </a>
              ) : (
                item.show
              )}
            </span>
            <span className="kind">{item.kind}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
