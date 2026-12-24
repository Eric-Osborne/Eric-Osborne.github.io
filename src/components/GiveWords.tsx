import { Source } from "@/components/Spread";
import { book, give } from "@/data/published";
import { site } from "@/data/site";

/** The same words in the window and on the page. */
export default function GiveWords() {
  return (
    <div className="give-words">
      <div className="give-kept">
        <p>
          <strong>{site.kept}</strong>
        </p>
        <p>{give.kept}</p>
      </div>
      <p>
        {give.church}{" "}
        <a href={give.churchLink.href} className="text-link">
          {give.churchLink.label}
        </a>
      </p>
      <Source from={give.from} />
      <p>
        {give.book}{" "}
        <a href={book.buy.href} className="text-link">
          {book.buy.label}
        </a>
      </p>
      <p>{give.holds}</p>
    </div>
  );
}
