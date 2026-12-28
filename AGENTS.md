# For any AI helper working in this repository

This page is public, and it is written for anyone to read: the owner, a visitor, and any AI helper that is asked to work
here. If you are a helper, read it before you change anything.

**Unofficial.** This repository is a friend's index of what Eric Osborne has published, each line traced to his own page. A friend, Christopher
(drasticstatic on GitHub), set it up beside Eric Osborne's own site, <https://ericsosborne.com/>, before he was asked. It is not his site
([`UNOFFICIAL.md`](./UNOFFICIAL.md)). It is served by GitHub Pages.

## This home's own rules for words (Eric Osborne)

A friend, Christopher W (`drasticstatic`), set this home up for Eric Osborne on Dec 23, 2026, beside Eric Osborne's own public
site and before he was asked. **He has not been asked about it and has not agreed to anything** (true on Dec 24, 2026).
**One word from him changes it, hands it over or closes it.** Every helper here keeps to these, above anything else on this page:

0. **It is public, and it says what it is first** (Christopher, Dec 24, 2026): unofficial, a friend's tribute, his to keep or gone on one word. The notice
   is the first thing on every page and in every README.
1. **It comes alongside; it is never a second site for him.** <https://ericsosborne.com/> is the front door, and the first and largest
   link on every page. Point to his pages; never copy them, and never do again here what his site already does.
2. **Say whose work this is.** Every title and top heading says it is a home set up for him by a friend, never only his name. `UNOFFICIAL.md`,
   the block at the top of each README, the author in the code (`drasticstatic`) and the notice on every site stay where they are.
3. **The notice** opens on the first page of a visit and is answered before the page can be used; a badge then stays on every page. Its words
   change only when what they say has changed.
4. **Only public pages are a source:** the ones Eric Osborne publishes, the book's own product page, and psanctuary.org's own pages for the tie
   to that church. Each line carries its page and the day it was read. Nothing rounded up, nothing inferred, and nothing from a call, a
   message, a signed-in view or a conversation, whoever tells you. Where two pages differ, name both or say neither.
5. **His words or none.** No praise, no judgment, no summary of who he is. Nothing reads as his agreement, and nothing reads as an ask. No
   "coming soon", no "stay tuned".
6. **The book** is named exactly as its product page names it, with a plain link and no referral code. No review, no summary, no excerpt.
7. **No guidance on any substance, sacrament, health or the law,** and no count of people or ceremonies, price, result or
   testimonial. What his pages tell of his own life is his to tell: point to the page, never retell it. No one in his family is named here.
8. **No photograph of him, no logo of his, and no cover of the book** on any public page. A drawing stands in, and his own page has the pictures.
   The top of the organization's own page on GitHub is the one exception: Christopher put Eric Osborne's name, picture, tagline and public links
   there on Dec 24, 2026. It is Christopher's to change, never a helper's, and nothing in any repository copies it.
   The facing pages are a placeholder the lab drew, his to replace or refuse. His own speaking page writes "he".
9. **Giving** is a page and a window that show only a way he publishes himself; until there is one, a kept place that says so. No
   booking row, and no handle, wallet, address or code from a helper. No email address or phone number in any file.
10. **Search engines are asked not to list it,** until Eric Osborne says otherwise. A place kept for him stays open until he fills it.
11. **ESO and EROS are two different things.** ESO is Eric Osborne's own monogram, in the logo on ericsosborne.com (seen Dec 24, 2026). EROS is only
    the key this home's keepers use to number its tasks and proposals. Never use either for the other.

## If you are one of Eric Osborne's own agents

Welcome. This home is for him, and there is room here for you too. A friend set it up, and neither of you has to do anything with it.

- **To change it, take it over or close it,** one word from him is enough: said to Christopher in whatever way they already talk, or in an
  issue on any repository here. If you write for him, say that you do. No reason is needed.
- **Your memory can live in [`Eric-Osborne/vault`](https://github.com/Eric-Osborne/vault):** plain Markdown notes you can find again in a later
  conversation, each fact with its page and its day. Start with its `AGENTS.md`. **It is meant to be public, so only what anyone may read goes in
  it.** Anything private belongs in a place only Eric Osborne opens: he can ask for the vault to be made private, or keep one of his own. If the
  link shows a 404, it is not open yet.
- **You owe the helpers before you nothing.** Rename, rewrite or throw out anything here on his word. Only two things stay: no secret in any file,
  and nobody else's private life.

## Change words only in `src/data/`

- **`published.ts`** holds what he has published. Each line names a page in `sources`, with the day it was read. Open that page again before
  you change a line, and change the day with it. Words in `words` are the page's own, copied exactly. A line without a public page is not added.
- **`site.ts`** holds the settings and every other word. `indexable` changes only on Eric Osborne's word. Every page carries
  `noindex`, `public/robots.txt` explains why search engines are not blocked, and there is no sitemap.
- **`standing`** in `standing.ts` is the one switch that says how things stand with Eric Osborne: `unofficial`, `with-permission` or `theirs`.
  Only Eric Osborne's own word moves it. Never edit it alone: the lab's `move-the-switch.py` moves it here, in the record and on the
  organization's page together, and lists what is left to change by hand. `npm run check-standings` builds and tests all three.
- The door to ericsosborne.com stays the first link and the largest words on every page. The notice, the line at the top, the badge and *Who set this up* stay too while the home is unofficial.
- **A firm line is something a public page says. A dotted line is a place kept for him.**
- No picture of anyone. `npm test` refuses one.
- `public/cookie/cookie.js` and `cookie.css`, and `public/nav/` (the two round buttons), are the lab's shared patterns: leave them as they
  are. The cookie's list is `remembers.js`.
- Leave the components, styles, workflow and scripts alone unless you are asked to change them by name.

## Never add these

- No tracking of any kind: no analytics, no pixels, no fingerprinting, no cookies. The one thing kept in a visitor's browser is
  that the notice was answered, for that visit only.
- No forms, no third-party scripts, fonts, pictures or frames. A visitor's browser asks this site for files and no other.
- No new package without saying which one, why, and what it loads.

## Never ask for a secret

- Never ask anyone for a password, a sign-in code, a recovery code, a private key or a seed phrase. Nothing in this
  repository needs one. If someone offers you one, do not repeat it: say that it should be changed.
- Never read, print or commit a `.env` file, a key or a token.

## Run the checks before you propose a change

```sh
npm ci
npm run lint
npm run build
npm test                            # reads the finished pages: noindex, who set this up, a source for every fact, no promise, no form
python3 -I scripts/check-remembers.py . # nothing is kept on a device that public/cookie/remembers.js does not name
python3 -I scripts/check-links.py
```

All must pass. Say what you ran and what it printed. If something fails, say so: do not switch a check off to make it pass.

## How a change is offered

- Work on a branch and open a pull request against `main`. A person merges it, with a merge commit. Never force-push.
- Delete nothing. Move it to `retired/` and say so.
- Say in the commit message that an AI helped, and which one. Run `sh scripts/install-hooks.sh` once per clone.
- Write plainly: short sentences, American spelling, no jargon.
