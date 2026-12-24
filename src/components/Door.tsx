"use client";

import { usePathname } from "next/navigation";
import FacingPages from "@/components/FacingPages";
import { site } from "@/data/site";

/** The door to his own site: the first link and the largest words on every page. On the front page the open book stands beside it. */
export default function Door() {
  const front = usePathname() === "/";
  return (
    <a href={site.door.href} className={front ? "door door-front" : "door"}>
      <span className="frame">
        <span>
          <span className="door-label">{site.door.label}</span>
          <span className="door-address">{site.door.address}</span>
        </span>
        {front ? <FacingPages /> : null}
      </span>
    </a>
  );
}
