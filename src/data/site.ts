/*
 * The settings of this site, and the words that are not facts about Eric Osborne.
 * What he has published, each line with its page and the day it was read, is in published.ts beside this file.
 * To change what the site says, change the text between the quote marks and save. The rules for words are in AGENTS.md.
 */

import { own, says, stands } from "./standing.ts";

/* How this home stands with Eric Osborne is ONE SWITCH, in standing.ts beside this file. */

const OWN = own.href;

export const site = {
  /** Whose site this is, said first. Never only Eric Osborne's name: that would read as his own site. */
  title: says.title,
  name: "Eric Osborne",
  organization: "Eric-Osborne",
  address: "https://eric-osborne.github.io/",
  language: "en-US",

  /** false = search engines are asked not to list the site. It changes only on Eric Osborne's own word. */
  indexable: false,

  /** The color family, indigo: the lab's paint, not a brand. The whole site is drawn from these six values. */
  tone: {
    primary: "#4444b0",
    deep: "#171642",
    mid: "#322a94",
    tint: "#eeeffc",
    onDark: "#a9b0f7",
    onDarkSoft: "#d5d9fd",
  },

  /** Who made this site: its author and its publisher, for people and for programs. */
  maker: { name: "drasticstatic", person: "Christopher", href: "https://github.com/drasticstatic" },

  /** The door. It is the first link and the largest words on every page. */
  door: { label: "Go to Eric Osborne’s own site", address: "ericsosborne.com", href: OWN },

  /** The sentence under the title on the front page. */
  line: says.lead,

  /** The pages, in the order they turn. */
  pages: [
    { href: "/", name: "Index" },
    { href: "/book/", name: "The book" },
    { href: "/talks/", name: "Talks" },
    { href: "/dates/", name: "Dates" },
    { href: "/for-him/", name: "For him" },
    { href: "/give/", name: "Give" },
  ],

  /** What a dotted place says. Never fill one with a guess, a sample or "coming soon". */
  kept: "Kept for Eric",

  /** The notice: a window on the first page of a visit, a badge after it, and a banner where scripts are off. */
  notice: {
    title: "This is not Eric Osborne’s own site",
    made: "It was made by a friend, Christopher (drasticstatic on GitHub), not by Eric Osborne.",
    stands,
    real: "His own site, ericsosborne.com, is the real front door.",
    his: "It is a friend’s tribute beside Eric Osborne’s own site, open to everyone. It is still finding its fit with what Eric Osborne is doing, and becomes Eric Osborne’s only if Eric Osborne takes the keys. One word from Eric Osborne keeps it or closes it.",
    go: "Go to Eric Osborne’s own site",
    stay: "I understand, show me this page",
    badge: "Unofficial: set up by a friend",
    badgeHint: "Read the notice again",
  },

  /** Said in full at the foot of every page. */
  friend: {
    title: "Who set this up",
    before: "This home was set up for Eric Osborne by a friend, Christopher (",
    name: "drasticstatic",
    href: "https://github.com/drasticstatic",
    after: " on GitHub), before Eric Osborne was asked.",
    stands:
      "One word from Eric Osborne changes it, hands it over or closes it. It is still finding its fit with what Eric Osborne is doing, and becomes Eric Osborne’s only if Eric Osborne takes the keys. Nothing here speaks for Eric Osborne, for any church or for any publisher.",
  },

  notFound: {
    title: "Nothing is kept here.",
    line: "There is no page at this address.",
    back: "Back to the index",
  },

  /** The foot that stays at the bottom of the window: the cookie, these links, and two round buttons. */
  foot: {
    links: [
      { label: "ericsosborne.com, his own site", href: OWN },
      { label: "This home on GitHub", href: "https://github.com/Eric-Osborne" },
      { label: "The record", href: "https://eric-osborne.github.io/changelog-astro-public/" },
    ],
  },

  ui: {
    skip: "Skip to the page",
    description: says.description,
  },
};
