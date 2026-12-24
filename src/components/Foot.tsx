"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

/*
 * The foot of every page. It stays at the bottom of the window (the notice's badge stays at the top), and holds the cookie, whose card
 * says what is kept here and has two jump buttons, and three links. Three things show where a reader is: the line along the foot fills
 * as the page is read, "More below" stands above it while a page is at its top, and a round button goes back up once it is not.
 * Without scripts the foot is only its links.
 */
export default function Foot() {
  const foot = useRef<HTMLElement>(null);

  /* The cookie is three plain files (public/cookie), read once and in order, after the page has settled. */
  useEffect(() => {
    if (document.querySelector("script[data-cookie-file]")) return;
    for (const name of ["remembers", "cookie", "jump"]) {
      const file = document.createElement("script");
      file.src = `/cookie/${name}.js`;
      file.async = false;
      file.dataset.cookieFile = name;
      document.body.append(file);
    }
  }, []);

  useEffect(() => {
    const el = foot.current;
    if (!el) return;
    const read = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const at = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0;
      el.style.setProperty("--read", String(at));
      el.dataset.at = room < 160 ? "short" : window.scrollY < 40 ? "top" : "along";
    };
    read();
    const sized = new ResizeObserver(read);
    sized.observe(document.body);
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      sized.disconnect();
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const go = (top: number) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: still ? "auto" : "smooth" });
  };

  return (
    <footer ref={foot} className="foot">
      <span className="foot-line" aria-hidden="true" />
      <button type="button" className="foot-more" onClick={() => go(window.innerHeight * 0.8)}>
        {site.foot.more} <span aria-hidden="true">↓</span>
      </button>
      <button
        type="button"
        className="foot-up"
        aria-label={site.foot.up}
        title={site.foot.up}
        onClick={() => {
          go(0);
          document.getElementById("main")?.focus({ preventScroll: true });
        }}
      >
        <span aria-hidden="true">↑</span>
      </button>
      <div className="frame">
        <span data-cookie="" className="foot-cookie" />
        <ul>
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
