/*
 * What this site remembers: the one list of everything these pages keep on a visitor's device. The cookie at the foot of every page
 * shows it. One thing is kept, for this visit only: that the notice was answered. It is not something to be asked to forget (the notice
 * would then return on every page), and the browser drops it when the tab closes, so the list of things kept for longer is empty and the
 * card has no button for that. The pattern: my-template patterns/the-cookie. Before anything else is kept, its name goes here first,
 * and python3 -I scripts/check-remembers.py . must still print ok.
 */
window.REMEMBERS = {
  prefix: "eric-osborne-",
  address: "eric-osborne.github.io",
  welcome: false,

  items: [],

  beside: [
    {
      title: "Kept for this visit only",
      lead: "This is kept in this browser tab, and it is gone when the tab closes.",
      items: [
        {
          key: "eric-osborne-home-notice",
          store: "session",
          name: "That you answered the notice",
          text: "So that it does not open again on every page. The record and the reading room at this address read the same word.",
          shown: true,
        },
      ],
    },
    {
      title: "Other pages at this address",
      lead: "The record of changes is a separate set of pages here. It keeps the look you choose there and the day of your last visit, on this device, only once you make a choice there.",
      items: [
        {
          key: "Eric-Osborne-record",
          name: "How the record looks",
          text: "The scheme, motion and contrast you chose there.",
        },
        {
          key: "Eric-Osborne-record:visits",
          name: "The last visit to the record",
          text: "So it can show what is new since.",
        },
      ],
    },
  ],

  /* The one file that touches the browser's storage, and a test that only looks for the word. */
  writers: {
    "src/components/Notice.tsx": { why: "keeps the one word that the notice was answered, for this visit", keys: ["eric-osborne-home-notice"] },
    "tests/what-stays-true.test.mjs": "a test: it names the browser's storage to refuse it on every page, and keeps nothing",
  },

  /* Every file these pages need comes from this address. */
  loadsFrom: [],

  words: {
    none: "These pages set no cookies, and remember nothing about you from one visit to the next.",
    sent: "Nothing is sent anywhere. There are no trackers and no forms, and every file these pages need comes from this address. The cookie is a drawing.",
  },
};
