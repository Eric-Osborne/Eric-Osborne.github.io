/*
 * What Eric Osborne has published, and where each line was read.
 *
 * Every line names a page in `sources`. Each page was opened live on the day in `read`. Before you change a line or a date, open its
 * page again. Words between quotation marks are the page's own, copied exactly. Where two pages differ, `note` says so.
 * This is an index, not an account of him: no summary of who he is, no praise, no judgment.
 * Left out on purpose: counts of people or ceremonies, prices, results, testimonials, his family, and the arrest his pages tell of.
 */

export const sources = {
  home: { label: "ericsosborne.com", href: "https://ericsosborne.com/", read: "December 24, 2026" },
  about: { label: "ericsosborne.com/about", href: "https://ericsosborne.com/about", read: "December 24, 2026" },
  speaking: { label: "ericsosborne.com/speaking", href: "https://ericsosborne.com/speaking", read: "December 24, 2026" },
  services: { label: "ericsosborne.com/services", href: "https://ericsosborne.com/services", read: "December 24, 2026" },
  bookPage: { label: "his own page for the book", href: "https://ericsosborne.com/sign-up-book-page", read: "December 24, 2026" },
  journal: { label: "journal.ericsosborne.com", href: "https://journal.ericsosborne.com/start/", read: "December 24, 2026" },
  amazon: { label: "the book’s page on Amazon", href: "https://www.amazon.com/dp/B0HPM7NNV5", read: "December 24, 2026" },
  youtube: { label: "his YouTube channel", href: "https://www.youtube.com/@eric_s_osborne", read: "December 24, 2026" },
  linkedin: { label: "his public LinkedIn page", href: "https://www.linkedin.com/in/eric-osborne-0b7744b6/", read: "December 24, 2026" },
  church: { label: "psanctuary.org/about", href: "https://www.psanctuary.org/about", read: "December 24, 2026" },
  churchBio: { label: "psanctuary.org/eric", href: "https://www.psanctuary.org/eric", read: "December 24, 2026" },
} as const;

export type SourceKey = keyof typeof sources;
export type Link = { label: string; href: string };

/** One line of the index: a page of his, and words copied from it. `words` are the page's own; `plain` is ours, and only says what is there. */
export type Entry = { name: string; from: SourceKey; words?: string; plain?: string; more?: Link };

export const ownPages: readonly Entry[] = [
  { name: "ericsosborne.com", from: "home", words: "One-on-one psychedelic mentorship for high performers." },
  { name: "About", from: "about", words: "A life at the threshold." },
  { name: "Mentorship", from: "services", words: "Insight is the easy part. Living it is the work." },
  { name: "The Book", from: "bookPage", words: "We were told it was a renaissance. What it needs is a reformation." },
  { name: "Speaking", from: "speaking", words: "Conversations on the sacred, leadership and what comes next." },
  { name: "The Horizon Journal", from: "journal", words: "Remember what opened in you." },
];

export const elsewhere: readonly Entry[] = [
  { name: "YouTube, @eric_s_osborne", from: "youtube", plain: "His channel. It lists two podcasts, The Eric Osborne Podcast and Not Your Guru." },
  { name: "LinkedIn", from: "linkedin", plain: "His public page." },
  { name: "The book on Amazon", from: "amazon", plain: "The Psychedelic Reformation, from Parasol Publishing." },
];

/** The tie to Psanctuary, only as psanctuary.org's own page names it. */
export const church: Entry = {
  name: "Psanctuary",
  from: "church",
  words: "Co-founder · Board President · Founding Minister",
  plain: "That is how the church’s own page lists him. The church speaks for itself there, and this home does not speak for it.",
  more: { label: "Psanctuary’s home on GitHub", href: "https://github.com/psanctuary" },
};

/** Dates, in the pages' own words. `words` are copied exactly; `plain` is ours. */
export type Dated = { when: string; words?: string; plain?: string; from: readonly SourceKey[]; note?: string };
export const dates: readonly Dated[] = [
  { when: "1999", words: "Eric S. Osborne has worked with psilocybin since 1999.", from: ["speaking"] },
  {
    when: "2013",
    words: "In 2013 he founded MycoMeditations in Treasure Beach, Jamaica, the world’s first public psilocybin retreat",
    from: ["speaking", "churchBio"],
    note: "psanctuary.org/eric gives 2012, and says co-founded.",
  },
  { when: "2014", plain: "Indiana State Certified Wild Mushroom Expert, Indiana State Board of Health, issued May 2014.", from: ["linkedin"] },
  { when: "2015", plain: "PLEDG INC, Executive Director, from October 2015.", from: ["linkedin", "churchBio"], note: "psanctuary.org/eric names him as its founder." },
  { when: "2020", plain: "Psanctuary’s page gives 2020 as the year it was founded, and names him as one of three founders.", from: ["church"] },
  { when: "2021", words: "a nationwide sacred mushroom church that has held Sunday service every week since February 2021", from: ["speaking"] },
  { when: "2026", plain: "The Psychedelic Reformation, published November 2, 2026.", from: ["amazon"] },
];

export const book = {
  title: "The Psychedelic Reformation",
  subtitle: "Why Psilocybin Belongs in a Church, Not a Clinic",
  author: "Eric Osborne",
  publisher: "Parasol Publishing",
  published: "November 2, 2026",
  form: "Paperback, 248 pages",
  isbn: "979-8982261939",
  buy: { label: "The book’s page on Amazon", href: "https://www.amazon.com/dp/B0HPM7NNV5" },
  own: { label: "The book, on his own site", href: "https://ericsosborne.com/sign-up-book-page" },
};

/** The three subjects, in the words of his speaking page. */
export const topics = ["Why psilocybin belongs in a church, not a clinic", "The predatory facilitator problem", "Leading from inner clarity"] as const;

export type Appearance = { year: string; show: string; kind: "Podcast" | "Press"; href?: string };

/** Shows and press in the order his speaking page lists them, newest first, with the links it gives. Episode titles are left to it. */
export const appearances: readonly Appearance[] = [
  { year: "2026", show: "Spirit Gym with Paul Chek", kind: "Podcast" },
  { year: "2026", show: "Mycopreneur with Dennis Walker", kind: "Podcast", href: "https://www.listennotes.com/podcasts/mycopreneur-dennis-walker-7_sHNS4bXi2/" },
  { year: "2026", show: "Kyle Kingsbury Podcast", kind: "Podcast", href: "https://open.spotify.com/episode/4oDxBoueaW3DawhBgDIfok" },
  { year: "2026", show: "Born Free Method with Dr. Nathan Riley", kind: "Podcast", href: "https://nathanrileyobgyn.substack.com/p/finding-psanctuary-equal-parts-flower" },
  { year: "2026", show: "Earthlings Podcast", kind: "Podcast", href: "https://earthlingspodcast.com/episodes/150-mushroom-church/" },
  { year: "2024", show: "Anti-Hero’s Journey", kind: "Podcast", href: "https://podcasts.apple.com/us/podcast/eric-osbourne-founder-psanctuary-church-mycomeditations/id1706566126?i=1000658423624" },
  { year: "2023", show: "Chronic Pain Rewired", kind: "Podcast", href: "https://podcasts.apple.com/us/podcast/meet-a-mushroom-maestro-eric-osborne-w-psanctuary/id1695612938?i=1000622438807" },
  { year: "2023", show: "Psychedelic Conversations with Susan Guner", kind: "Podcast", href: "https://creators.spotify.com/pod/profile/susan-guner/episodes/Psychedelic-Conversations--Eric-Osborne---Conference-Reflections-PsychedelicScience2023-e2c3uj6" },
  { year: "2023", show: "The Conversation", kind: "Press", href: "https://theconversation.com/how-nones-the-religiously-unaffiliated-are-finding-meaning-purpose-and-spirituality-in-psychedelic-churches-207461" },
  { year: "2023", show: "Psychedelic IQ", kind: "Podcast", href: "https://psychedeliciq.substack.com/p/a-walking-trigger-in-the-psychedelic-ab8" },
  { year: "2022", show: "LEO Weekly", kind: "Press", href: "https://www.leoweekly.com/news/higher-power-how-psanctuary-louisvilles-psychedelic-mushroom-church-finds-faith-with-fungi-15771273/" },
  { year: "2021", show: "Altered States of Context", kind: "Podcast", href: "https://podcasts.apple.com/us/podcast/alternative-contexts-retreats-religion-and-more-with/id1574529959?i=1000536728078" },
  { year: "2021", show: "Fungi Academy", kind: "Press", href: "https://fungiacademy.com/welcome-to-psanctuary-americas-first-magic-mushroom-church/" },
  { year: "2020", show: "The Sunday Times, by Decca Aitkenhead", kind: "Press", href: "https://www.thetimes.com/uk/healthcare/article/how-a-jamaican-psychedelic-mushroom-retreat-helped-me-process-my-grief-96wkls3f7" },
  { year: "2020", show: "Who’s Behind the Mask", kind: "Podcast", href: "https://podbay.fm/p/whos-behind-the-mask/e/1594789200" },
  { year: "2019", show: "Mushroom Revival Podcast", kind: "Podcast", href: "https://www.mushroomrevival.com/blogs/podcast/magic-mushrooms-in-jamaica-with-eric-osborne-episode-7" },
  { year: "2012", show: "LEO Weekly", kind: "Press", href: "https://www.leoweekly.com/news/locavore-lore-the-mushroom-man-15773564/" },
  { year: "Earlier", show: "The Mindfulness Experience", kind: "Podcast", href: "https://themindfulnessexperience.podbean.com/e/psanctuary-mindset-eric-osborne-founder-president-lead-minister/" },
  { year: "Earlier", show: "Psychedelic Conversations", kind: "Podcast", href: "https://www.youtube.com/watch?v=bqQ3YoDf97Q" },
  { year: "Earlier", show: "Living Undeterred Podcast", kind: "Podcast", href: "https://www.youtube.com/watch?v=W2gZcy6U41A" },
  { year: "Earlier", show: "Interview with Jonas Rosen", kind: "Podcast", href: "https://www.youtube.com/watch?v=KF8wNT5tXbk" },
  { year: "Earlier", show: "Open Your Eye", kind: "Podcast", href: "https://rumble.com/v3t8z5p-open-your-eye-ep-94-with-guest-eric-osborne.html" },
  { year: "Earlier", show: "Always Another Way Podcast", kind: "Podcast", href: "https://www.youtube.com/watch?v=PBFb2-Kknr0" },
  { year: "Earlier", show: "NUVO", kind: "Press", href: "https://www.nuvo.net/food/eric-osborne-mushroom-nerd/article_1bae6af0-d6dd-58dd-90af-6408a49b88fa.html" },
];

/** Giving. A helper never supplies a way to give: only one he publishes himself may ever stand here. */
export const give = {
  kept: "Eric Osborne publishes no way to give to him. If he does, it goes here, quoted from his own page.",
  church: "His mentorship page says that any donation “goes to Psanctuary, never to me.” Psanctuary keeps that on its own pages.",
  churchLink: { label: "psanctuary.org", href: "https://www.psanctuary.org/" },
  book: "The book is sold by its bookseller, not here.",
  holds: "This site takes no payment and holds nothing.",
  from: ["services"] as readonly SourceKey[],
};

/** What a home on GitHub can hold for him, if he ever wants it. Nothing here is an ask. */
export const canHold: readonly { name: string; text: string; link?: Link }[] = [
  {
    name: "A record of changes",
    text: "Every change made to this home, with its day, in plain words. If he ever wants to keep a record of his own work this way, the pages are ready.",
    link: { label: "Read the record", href: "https://eric-osborne.github.io/changelog-astro-public/" },
  },
  {
    name: "A shelf for proposals",
    text: "A private place where an idea is written down once, on one page, and waits without a date. “Not now” is a complete answer, and so is silence.",
  },
  {
    name: "Memory for his own agents",
    text: "If he works with an AI helper, it can keep notes here between one conversation and the next, in plain files called the vault. It is meant to be open to everyone, so only public things go in it. One word makes it private.",
    link: { label: "What an agent finds here", href: "/llms.txt" },
  },
];

/** One word is enough. */
export const oneWord: readonly { word: string; then: string }[] = [
  { word: "Change it", then: "Any line, any page, the same day." },
  { word: "Hand it over", then: "He becomes its owner, and every key is his." },
  { word: "Close it", then: "Every public page comes down. No reason is needed." },
];
