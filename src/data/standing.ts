/*
 * How this home stands with Eric Osborne. THE ONE SWITCH is `standing`, below. It has three values:
 *
 *   "unofficial"        today. Eric Osborne did not make this home. A line at the top of every page says so, and a notice comes first.
 *   "with-permission"   Eric Osborne has said yes. The line, the notice and the badge go. One quiet line stands at the foot.
 *   "theirs"            Eric Osborne holds the keys. The foot says only what Eric Osborne wants said (`theirWords`), or nothing.
 *
 * ONLY ERIC OSBORNE'S OWN WORD MOVES IT. The front page and the record hold the same copy of this file, and the first lines of the
 * organization's page on GitHub say the same. Never edit one alone: scripts/move-the-switch.py in the home's lab writes all of them.
 * "Take it all down" is not a value here. It is one word from Eric Osborne at any time, whatever this says.
 */
export type Standing = "unofficial" | "with-permission" | "theirs";
export const standing = "unofficial" as Standing;

/** Read only while the home is unofficial: whether Eric Osborne has been told of it. "told" is not a yes. */
export const asked = "not-asked" as "not-asked" | "told";

/** What Eric Osborne wants said at the foot once the keys are Eric Osborne's. Eric Osborne's own words, or empty: then nothing is said. */
export const theirWords = "";

/** Eric Osborne's own site: the real one, whatever the standing. */
export const own = { href: "https://ericsosborne.com/", label: "ericsosborne.com" };

/** A sentence with a link to Eric Osborne's own site in the middle of it. */
export interface Line {
  before: string;
  after: string;
}

export interface Says {
  /** The line at the top of every page. */
  top: Line | null;
  /** The quiet line at the foot of every page. */
  foot: Line | null;
  title: string;
  /** Said after every title. */
  tag: string;
  description: string;
  /** What this is, in one sentence, under the first heading. */
  lead: string;
}

const LEAD = "A friend’s index of what Eric Osborne has published, each line traced to his own page.";

export const everyStanding: Record<Standing, Says> = {
  unofficial: {
    top: {
      before: "Unofficial: a friend set this site up, not Eric Osborne. Eric Osborne’s own site, ",
      after: ", is the real one. This one is still finding its fit, and one word from Eric Osborne hands it over or takes it down.",
    },
    foot: null,
    title: "A home set up for Eric Osborne by a friend",
    tag: " (unofficial)",
    description: `Unofficial. ${LEAD} Made by a friend, not by Eric Osborne, and still finding its fit. Eric Osborne’s own site is ${own.label}.`,
    lead: LEAD,
  },
  "with-permission": {
    top: null,
    foot: { before: "Made by a friend, with Eric Osborne’s permission. Eric Osborne’s own site is ", after: "." },
    title: "A home set up for Eric Osborne by a friend",
    tag: "",
    description: `${LEAD} Made by a friend, with Eric Osborne’s permission. Eric Osborne’s own site is ${own.label}.`,
    lead: LEAD,
  },
  theirs: {
    top: null,
    foot: null,
    title: "Eric Osborne on GitHub",
    tag: "",
    description: "What Eric Osborne has published, each line with its own page.",
    lead: "What Eric Osborne has published. Every line leads to the page it came from.",
  },
};

export const says = everyStanding[standing];
export const unofficial = standing === "unofficial";

/** The notice's sentence on whether Eric Osborne knows. */
export const stands = {
  "not-asked": "Eric Osborne has not been asked about it and has not agreed to anything.",
  told: "Eric Osborne has been told about it and has not agreed to anything.",
}[asked];
