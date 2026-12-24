"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type MouseEvent } from "react";
import GiveWords from "@/components/GiveWords";
import { site } from "@/data/site";

/** Whose home this is, the pages, and Give. Give opens a window; without scripts, or with a new tab, it is a plain link to /give/. */
export default function Bar() {
  const path = usePathname().replace(/\/$/, "");
  const give = useRef<HTMLDialogElement>(null);
  function open(event: MouseEvent) {
    if (path === "/give" || event.metaKey || event.ctrlKey || event.shiftKey || !give.current?.showModal) return;
    event.preventDefault();
    give.current.showModal();
  }
  return (
    <header className="bar">
      <nav className="frame" aria-label="Pages of this home">
        <ul>
          {site.pages.map((page) => {
            const here = path === page.href.replace(/\/$/, "") ? "page" : undefined;
            return (
              <li key={page.href}>
                <Link href={page.href} aria-current={here} onClick={page.href === "/give/" ? open : undefined}>
                  {page.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <dialog
        ref={give}
        className="window"
        aria-labelledby="give-window"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div>
          <div className="window-head">
            <h2 id="give-window">Give</h2>
            <button type="button" onClick={() => give.current?.close()}>
              Close
            </button>
          </div>
          <GiveWords />
          <p>
            <Link href="/give/" className="text-link" onClick={() => give.current?.close()}>
              Open this as a page
            </Link>
          </p>
        </div>
      </dialog>
    </header>
  );
}
