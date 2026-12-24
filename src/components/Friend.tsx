import { site } from "@/data/site";

/** Who set this up, and how it stands. It is on every page. */
export default function Friend() {
  const { title, before, name, href, after, stands } = site.friend;
  return (
    <section aria-labelledby="friend" className="friend">
      <h2 id="friend">{title}</h2>
      <div>
        <p>
          {before}
          <a href={href} className="text-link">
            {name}
          </a>
          {after}
        </p>
        <p>{stands}</p>
      </div>
    </section>
  );
}
