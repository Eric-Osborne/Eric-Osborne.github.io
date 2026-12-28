import { site } from "@/data/site";
import { own, says, standing, theirWords } from "@/data/standing";

/** Who set this up, and how it stands. It is on every page. */
export default function Friend() {
  const { title, before, name, href, after, stands } = site.friend;
  /* With his permission: one quiet line. Once the keys are his: only what he wants said, or nothing. */
  if (says.foot)
    return (
      <p className="friend foot-says">
        <span>
          {says.foot.before}
          <a href={own.href} className="text-link">
            {own.label}
          </a>
          {says.foot.after}
        </span>
      </p>
    );
  if (standing === "theirs") return theirWords ? <p className="friend foot-says">{theirWords}</p> : null;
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
