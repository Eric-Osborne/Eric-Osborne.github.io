import type { Metadata } from "next";
import FacingPages from "@/components/FacingPages";
import { Go, Source } from "@/components/Spread";
import { book } from "@/data/published";

export const metadata: Metadata = { title: "The book" };

/* No cover and no photograph: the open book in lines stands in, and his own page has the picture. */
export default function BookPage() {
  return (
    <div className="book">
      <div className="book-words">
        <h1>{book.title}</h1>
        <p className="book-subtitle">{book.subtitle}</p>
        <dl>
          <div>
            <dt>Author</dt>
            <dd>{book.author}</dd>
          </div>
          <div>
            <dt>Publisher</dt>
            <dd>
              {book.publisher}, {book.published}
            </dd>
          </div>
          <div>
            <dt>Form</dt>
            <dd>{book.form}</dd>
          </div>
          <div>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </div>
        </dl>
        <p className="row-links">
          <Go to={book.own} />
          <Go to={book.buy} />
        </p>
        <Source from={["amazon"]} />
      </div>
      <figure className="stand-in">
        <FacingPages />
        <figcaption>
          A drawing stands here in place of a picture. His photograph with the book is on{" "}
          <a href={book.own.href} className="text-link">
            his own page
          </a>
          .
        </figcaption>
      </figure>
    </div>
  );
}
