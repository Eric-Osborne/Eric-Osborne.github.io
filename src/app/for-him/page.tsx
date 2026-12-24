import type { Metadata } from "next";
import { Go, PageHead, Row } from "@/components/Spread";
import { canHold, oneWord } from "@/data/published";

export const metadata: Metadata = { title: "For him, if he wants it" };

export default function ForHimPage() {
  return (
    <>
      <PageHead title="For him, if he wants it" line="His own site does its work already. A home on GitHub can hold a few things beside it, and none of them is needed." />
      <section aria-labelledby="holds" className="block">
        <h2 id="holds">What it can hold</h2>
        <ul className="rows">
          {canHold.map((item) => (
            <Row key={item.name} facing={item.link ? <Go to={item.link} /> : null}>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </Row>
          ))}
        </ul>
      </section>
      <section aria-labelledby="word" className="block">
        <h2 id="word">One word from him is enough</h2>
        <dl className="one-word">
          {oneWord.map(({ word, then }) => (
            <div key={word}>
              <dt>{word}</dt>
              <dd>{then}</dd>
            </div>
          ))}
        </dl>
        <p className="lede">Said to Christopher in whatever way they already talk. If he says nothing, that is fine too: these pages go on saying who made them.</p>
      </section>
      <section aria-labelledby="letters" className="block">
        <h2 id="letters">Two short names that are not the same</h2>
        <p className="lede">
          ESO is Eric Osborne’s own monogram, in the logo on{" "}
          <a href="https://ericsosborne.com/" className="text-link">
            ericsosborne.com
          </a>{" "}
          (seen December 24, 2026); EROS is only the key this home’s keepers use to number its tasks and proposals, and it is not a name for him or his work.
        </p>
      </section>
    </>
  );
}
