import type { Metadata } from "next";
import GiveWords from "@/components/GiveWords";
import { PageHead } from "@/components/Spread";

export const metadata: Metadata = { title: "Give" };

export default function GivePage() {
  return (
    <>
      <PageHead title="Give" line="Only a way he publishes himself may ever stand here." />
      <GiveWords />
    </>
  );
}
