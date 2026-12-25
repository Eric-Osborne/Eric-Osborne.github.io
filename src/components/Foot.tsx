"use client";

import { useEffect } from "react";
import { site } from "@/data/site";

/*
 * The foot of every page. It stays at the bottom of the window (the notice's badge stays at the top), and holds the cookie, whose card
 * says what is kept here, three links, and two round buttons: up to the top of the page and down to its foot. The line along the foot,
 * and the ring round the first button, fill as the page is read; "More below" stands above the foot while a page is at its top.
 * The cookie and the buttons are two of the lab's shared patterns, copied unchanged (public/cookie and public/nav).
 * Without scripts the foot is only its links.
 */
const FILES = [
  { src: "/cookie/remembers.js" },
  { src: "/cookie/cookie.js" },
  /* `into` is where the two buttons go. The foot has a line of its own, so nav.js is not asked for one. */
  { src: "/nav/nav.js", into: ".foot > .frame" },
];

export default function Foot() {
  /* Plain files, read once and in order, after the page has settled. */
  useEffect(() => {
    if (document.querySelector("script[data-foot-file]")) return;
    for (const { src, into } of FILES) {
      const file = document.createElement("script");
      file.src = src;
      file.async = false;
      file.dataset.footFile = "";
      if (into) file.dataset.into = into;
      document.body.append(file);
    }
  }, []);

  return (
    <footer className="foot">
      <span className="foot-line" aria-hidden="true" />
      <div className="frame">
        <span data-cookie="" className="foot-cookie" />
        <ul className="foot-links">
          {site.foot.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
