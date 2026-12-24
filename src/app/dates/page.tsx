import type { Metadata } from "next";
import { PageHead, Row, Source } from "@/components/Spread";
import { dates } from "@/data/published";

export const metadata: Metadata = { title: "Dates his pages give" };

export default function DatesPage() {
  return (
    <>
      <PageHead title="Dates his pages give" line="Words between quotation marks are the page’s own. Where two pages differ, both are named." />
      <ol className="rows dates">
        {dates.map((date) => (
          <Row key={date.when} facing={<Source from={date.from} note={date.note} />}>
            <h2>{date.when}</h2>
            <p>{date.words ? `“${date.words}”` : date.plain}</p>
          </Row>
        ))}
      </ol>
    </>
  );
}
