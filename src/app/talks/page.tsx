import type { Metadata } from "next";
import Heard from "@/components/Heard";
import { Go, PageHead, Source } from "@/components/Spread";
import { topics } from "@/data/published";

export const metadata: Metadata = { title: "Talks" };

export default function TalksPage() {
  return (
    <>
      <PageHead title="Talks" line="The subjects and the shows, as his speaking page lists them." />
      <section aria-labelledby="topics" className="block">
        <h2 id="topics">His three subjects</h2>
        <ul className="topics">
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
        <p className="after">
          <Go to={{ label: "Speaking and media, on his own site", href: "https://ericsosborne.com/speaking" }} />
        </p>
      </section>
      <section aria-labelledby="heard" className="block">
        <h2 id="heard">Shows and appearances</h2>
        <Heard />
        <Source from={["speaking"]} note="The order and the years are that page’s own. The first has no link there." />
      </section>
    </>
  );
}
