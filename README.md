<!-- readme-standard: 2026-11-02 -->
> [!IMPORTANT]
> **Unofficial. This is not Eric Osborne's own account.** It is a tribute, made by a friend, Christopher ([drasticstatic](https://github.com/drasticstatic) on GitHub), not by Eric Osborne. Eric Osborne has not been asked about it and has not agreed to anything. Eric Osborne's own site is the real front door: **<https://ericsosborne.com/>**. It is still finding its fit with what Eric Osborne is doing, and becomes Eric Osborne's only if Eric Osborne takes the keys. One word from Eric Osborne keeps it or closes it. More: [`UNOFFICIAL.md`](UNOFFICIAL.md).

<div align="center">

<img src="assets/banner.svg" width="100%" alt="The site of a home set up for Eric Osborne by a friend: an open book drawn in lines, twelve firm indigo lines on the left page and the same twelve dotted on the right. One line is bright: this repository.">

# The site of a home set up for Eric Osborne by a friend

*A friend's index of what Eric Osborne has published, each line traced to his own page. The largest door on every page goes to ericsosborne.com.*

[![Site](https://img.shields.io/badge/Site-eric--osborne.github.io-4444b0?style=flat-square)](https://eric-osborne.github.io/)
![Search engines](https://img.shields.io/badge/Search_engines-asked_not_to_list_it-171642?style=flat-square)
![Set up](https://img.shields.io/badge/Set_up-2026--12--23-322a94?style=flat-square)
![For](https://img.shields.io/badge/For-Eric_Osborne-64748b?style=flat-square)

<img src="assets/icons/map-pin.svg" width="16" height="16" alt=""> **You are here:** Eric-Osborne › `Eric-Osborne.github.io` · public · `main` is the working branch

</div>

**Set up for Eric Osborne by a friend, Christopher ([drasticstatic](https://github.com/drasticstatic) on GitHub), before Eric Osborne was asked.** One word from Eric Osborne changes it, hands it over or closes it. It is still finding its fit with what Eric Osborne is doing, and becomes Eric Osborne's only if Eric Osborne takes the keys. Nothing here speaks for Eric Osborne, for any church or for any publisher. The place to go is <https://ericsosborne.com/>.

## <img src="assets/icons/compass.svg" width="24" height="24" alt=""> TL;DR

1. <img src="assets/icons/sprout.svg" width="16" height="16" alt=""> **What this is.** A companion to [ericsosborne.com](https://ericsosborne.com/), never a second site for him: an index, then The book, Talks, Dates, For him and Give. Every line shows the page it came from and the day it was read.
2. <img src="assets/icons/users-round.svg" width="16" height="16" alt=""> **Who it is for.** Anyone who looks for Eric Osborne on GitHub. The place to go is [ericsosborne.com](https://ericsosborne.com/).
3. <img src="assets/icons/footprints.svg" width="16" height="16" alt=""> **Do this first.** Go there.

## <img src="assets/icons/pencil-line.svg" width="24" height="24" alt=""> Change the words

What he has published, each line with its page and day, is in [`src/data/published.ts`](./src/data/published.ts). The settings and every other word are in
[`src/data/site.ts`](./src/data/site.ts). Press the pencil on GitHub, change the words
between the quote marks, and commit. Before you do, read the rules in [`AGENTS.md`](./AGENTS.md).

| Setting | Today | What it does |
| --- | --- | --- |
| `standing`, in `src/data/standing.ts` | `"unofficial"` | **the one switch.** `"unofficial"`: a line at the top of every page, the notice and the badge. `"with-permission"`: one quiet line at the foot instead. `"theirs"`: the foot says only what Eric Osborne wants said. It moves only on Eric Osborne's own word, and `move-the-switch.py` in the home's lab moves it here, in the record and on the organization's page together |
| `asked`, beside it | `"not-asked"` | read only while the home is unofficial. It becomes `"told"` once Eric Osborne knows of this home |
| `indexable` | `false` | search engines are asked not to list the site. It becomes `true` only on Eric Osborne's word |
| `pages` | six | the pages, in the order they turn |
| `kept` | `Kept for Eric` | what a dotted place says. Never fill one with a guess |
| `tone` | indigo | the six colors everything is mixed from, for light and dark. The lab's paint, not a brand |

## <img src="assets/icons/shield-check.svg" width="24" height="24" alt=""> The notice

On the first page of a visit a window opens and must be answered before the page can be used. It says who made this home, how it stands with
Eric Osborne, and where his own site is. Its first and stronger button goes to his site. Escape does not close it, focus stays inside it, and
nothing in it moves. After the answer a badge stays on every page and opens it again. Where scripts are off, the same words stand as a banner at
the top of every page. It is [`src/components/Notice.tsx`](./src/components/Notice.tsx). Never remove it, shrink it or let a page be used first.

## <img src="assets/icons/footprints.svg" width="24" height="24" alt=""> Finding your way on a page

The badge stays at the top of the window and the foot stays at the bottom. A line along the foot fills as a page is read, *More below* shows while a
page is at its top, and two round buttons go up to the top and down to the foot of the page. The cookie in the foot is a drawing: it opens a card that says what is kept on a device, with two
round buttons of its own when the card is taller than the window. Both are the lab's shared patterns, copied unchanged: [the cookie](https://github.com/drasticstatic/my-template/tree/main/patterns/the-cookie) and
[up and down](https://github.com/drasticstatic/my-template/tree/main/patterns/up-and-down). The cookie's list is
[`public/cookie/remembers.js`](./public/cookie/remembers.js), and `scripts/check-remembers.py` fails if anything is kept that is not on it.

## <img src="assets/icons/eye.svg" width="24" height="24" alt=""> See it live

Every change to `main` starts a build. Open the [Actions](../../actions) tab to watch it.

- **A green tick** means the change is live at [eric-osborne.github.io](https://eric-osborne.github.io/).
- **A red cross** means a check stopped the build. Nothing breaks: the site that was live stays as it was.

## <img src="assets/icons/history.svg" width="24" height="24" alt=""> Undo a change

GitHub keeps every version of every file. That cuts both ways: while this repository is public, anyone can read earlier
versions too, and making it private later does not take back copies already made. So put up only what is fine to stay public.
To go back, open the file, press **History**, copy the old words, and put them back. A helper can use `git revert <commit>`.

## <img src="assets/icons/key-round.svg" width="24" height="24" alt=""> Who keeps it, and how it comes down

Christopher W ([@drasticstatic](https://github.com/drasticstatic)) set it up and looks after it, with his helpers Alfred
(Claude Code) and Littlebird. An owner's seat is kept for Eric Osborne. One word from Eric Osborne changes any page, or takes
it all down: **Settings › Pages › Unpublish site** takes it off the web, and an owner can delete the repository or the
whole organization.

## <img src="assets/icons/shield-check.svg" width="24" height="24" alt=""> What it never does

- No sign-in, cookies, analytics or trackers. No form, no booking and no payment. The Give page and window hold a kept place: he publishes no way to give to him, and no helper supplies one.
- One word, that you answered the notice, is kept in the browser for that visit only and sent nowhere. A visitor's browser asks no other site for anything.
- No photograph of him, no logo of his and no cover of the book. A drawing stands in, and his own page has the picture.
- No copy of any page of his, no count of people or ceremonies, no price, no testimonial, no excerpt, no review, and no account of who he is.

## <img src="assets/icons/layers.svg" width="24" height="24" alt=""> How it is built

Next.js 16, React 19, Tailwind 4 and TypeScript, written out as plain files and served by GitHub Pages.

```sh
npm ci                              # install, exactly as package-lock.json says
npm run lint
npm run build                       # writes the site to out/
npm test                            # reads the finished pages in out/: what stays true of every one
python3 -I scripts/check-remembers.py . # nothing is kept on a device that the cookie's card does not name
python3 -I scripts/check-links.py   # every link and file in out/ resolves; nothing loads from elsewhere
```

| Path | What it holds |
| --- | --- |
| [`src/data/published.ts`](./src/data/published.ts) | what he has published, each line with its page and the day it was read |
| [`src/data/site.ts`](./src/data/site.ts) | the settings, the notice, and every other word |
| [`src/app/`](./src/app) | the pages, the page for a wrong address, and the styles |
| [`src/components/`](./src/components) | the notice, the door to his own site, the bar and the Give window, the foot, the rows, the list of talks, and *Who set this up* |
| [`src/fonts/`](./src/fonts) | the typeface, its license and where it came from |
| [`tests/`](./tests) | what must stay true of every finished page |
| [`public/humans.txt`](./public/humans.txt), [`public/llms.txt`](./public/llms.txt) | who made this, for people and for AI agents |
| [`public/robots.txt`](./public/robots.txt) | asks not to be listed, and says why search engines are let in to read that |

## <img src="assets/icons/git-pull-request.svg" width="24" height="24" alt=""> Suggest a change

Noticed something? Open an [issue](../../issues) or a pull request against `main`. Christopher reads them, and a person with the role merges with a merge commit, never a squash. Not on GitHub? Tell Christopher in your own words.

<sub>The front door follows the living [README standard](https://github.com/drasticstatic/my-template/blob/main/README-STANDARD.md). No license has been chosen for this repository. Eric Osborne's name and words are Eric Osborne's. The tab icon is a placeholder the lab drew. The typeface keeps its own license. Icons: Lucide (ISC). Kept by the drasticstatic lab.</sub>
