import { Index } from "@/components/Spread";
import { church, elsewhere, ownPages } from "@/data/published";
import { site } from "@/data/site";

/* The front page. The door to his own site stands above it (Door.tsx); this is the index beside the door. */
export default function HomePage() {
  return (
    <>
      <header className="page-head">
        <h1>{site.title}</h1>
        <p className="lede">{site.line}</p>
      </header>
      <section aria-labelledby="own" className="block">
        <h2 id="own">On his own site</h2>
        <Index entries={ownPages} />
      </section>
      <section aria-labelledby="elsewhere" className="block">
        <h2 id="elsewhere">Elsewhere</h2>
        <Index entries={elsewhere} />
      </section>
      <section aria-labelledby="church" className="block">
        <h2 id="church">The church he co-founded</h2>
        <Index entries={[church]} />
      </section>
    </>
  );
}
