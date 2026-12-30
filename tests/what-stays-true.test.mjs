/*
 * Run after the build: `npm run build && npm test`. It reads the finished pages in out/ and stops the publish if a page would be
 * listed, would pass for Eric Osborne's own site, would read as his agreement, or would do something this home promised not to do.
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import * as published from "../src/data/published.ts";
import { site } from "../src/data/site.ts";
import { everyStanding, own, says, standing, theirWords } from "../src/data/standing.ts";

const pages = readdirSync("out", { recursive: true }).filter((f) => f.endsWith(".html"));
const real = ["index.html", "404.html", ...site.pages.filter((p) => p.href !== "/").map((p) => `${p.href.slice(1)}index.html`)];
const stands = site.notice.stands;
/* Some promises are only for a home that is still unofficial, or still a friend's. The switch is src/data/standing.ts. */
const whileUnofficial = { skip: standing !== "unofficial" && "the standing has moved on" };
const read = (f) => readFileSync(path.join("out", f), "utf8");
const words = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[#\w]+;/g, " ")
    .replace(/\s+/g, " ");

const flat = (line) => `${line.before} ${own.label} ${line.after}`.replace(/\s+/g, " ").replace(/ ([,.])/g, "$1");
const plain = (html) => words(html).replace(/ ([,.])/g, "$1");

test("the one switch: three standings, and each says what is true of it", () => {
  assert.deepEqual(Object.keys(everyStanding), ["unofficial", "with-permission", "theirs"]);
  const { unofficial: now, "with-permission": yes, theirs } = everyStanding;
  assert.match(flat(now.top), /^Unofficial: a friend set this site up, not Eric Osborne\. .* is the real one\. This one is still finding its fit, and one word from Eric Osborne hands it over or takes it down\.$/);
  assert.equal(now.foot, null);
  assert.match(now.title + now.tag, / by a friend \(unofficial\)$/);
  for (const s of [yes, theirs]) {
    assert.equal(s.top, null);
    assert.doesNotMatch(JSON.stringify(s), /unofficial/i);
  }
  assert.match(flat(yes.foot), /^Made by a friend, with Eric Osborne’s permission\./);
  assert.equal(theirs.foot, null);
  assert.doesNotMatch(JSON.stringify(theirs), /friend|permission/i);
});

test("this standing is what every page says: the line at the top, or the line at the foot, never both", () => {
  for (const f of real) {
    const html = read(f);
    const text = plain(html);
    assert.equal(/class="[^"]*top-line/.test(html), says.top !== null, f);
    assert.equal(text.includes(flat(everyStanding.unofficial.top)), standing === "unofficial", f);
    assert.equal(text.includes(flat(everyStanding["with-permission"].foot)), standing === "with-permission", f);
    assert.equal(html.includes('id="notice"'), standing === "unofficial", f);
    if (standing === "unofficial") assert.ok(html.indexOf("top-line") < html.search(/<a [^>]*class="door/), `${f}: the line comes before the door`);
    else assert.doesNotMatch(text, /unofficial|has not (been asked|agreed)|not by Eric Osborne/i, f);
    if (standing === "theirs") {
      assert.doesNotMatch(html, /<meta name="(author|publisher)"/, f);
      if (theirWords) assert.ok(text.includes(theirWords), f);
    }
  }
});

test("every page is there, and the switch for search is off", () => {
  for (const f of real) assert.ok(pages.includes(f), f);
  assert.equal(site.indexable, false);
});

test("every page asks not to be listed, and there is no sitemap", () => {
  for (const f of pages) assert.match(read(f), /<meta name="robots" content="[^"]*noindex/, f);
  assert.deepEqual(readdirSync("out").filter((f) => /sitemap/i.test(f)), []);
  assert.doesNotMatch(readFileSync("out/robots.txt", "utf8"), /^sitemap:/im);
});

test("the notice is on every page, before anything else: a window, the same words as a banner, and a badge", whileUnofficial, () => {
  const { title, made, real: front, his, go, stay, badge } = site.notice;
  for (const f of real) {
    const html = read(f);
    const text = words(html);
    // twice: once in the banner (no scripts), once in the window
    for (const part of [title, made, stands, front, his]) assert.equal(text.split(part).length, 3, `${f}: ${part}`);
    assert.ok(text.includes(stay) && text.includes(badge), f);
    assert.match(html, /<dialog id="notice"[^>]*aria-labelledby="notice-title"[^>]*aria-describedby="notice-words"/, f);
    // the first, stronger answer is the link to his own site
    const window_ = html.slice(html.indexOf('<dialog id="notice"'), html.indexOf("</dialog>"));
    assert.ok(window_.indexOf(`href="${site.door.href}"`) > 0 && window_.indexOf(`href="${site.door.href}"`) < window_.indexOf("<button"), f);
    assert.ok(window_.includes(go), f);
    // the script stands right after the window and before the page itself, so the page is never usable first
    assert.ok(html.indexOf("showModal") > html.indexOf("</dialog>") && html.indexOf("showModal") < html.indexOf("<main"), f);
    assert.ok(html.indexOf("notice-banner") < html.indexOf("<main"), f);
  }
});

test("who made it is said in full at the foot of every page, and whom it does not speak for", whileUnofficial, () => {
  for (const f of real) {
    const text = words(read(f));
    assert.match(text, /set up for Eric Osborne by a friend, Christopher \( ?drasticstatic ?on GitHub\), before Eric Osborne was asked/, f);
    assert.match(text, /One word from Eric Osborne changes it, hands it over or closes it\. It is still finding its fit with what Eric Osborne is doing, and becomes Eric Osborne['’]s only if Eric Osborne takes the keys\. Nothing here speaks for Eric Osborne, for any church or for any publisher/, f);
  }
});

test("his own site is the first and largest door on every page", () => {
  for (const f of real) {
    const html = read(f);
    const after = html.slice(Math.max(0, html.indexOf("showModal")), html.length).replace(/^[\s\S]*?<body[^>]*>/, "");
    const first = after.match(/<a [^>]*href="(?!#)([^"]+)"/);
    assert.equal(first?.[1], site.door.href, f);
    assert.match(after, /class="door(-front| door-front)?"/, f);
  }
  const css = readFileSync("src/app/globals.css", "utf8");
  const largest = (at) => Number(css.slice(css.indexOf(at)).match(/font-size: clamp\([^,]+,[^,]+, ([\d.]+)rem\)/)[1]);
  assert.ok(largest("  .door-label {") > largest("\n  h1 {"), "the door's words are larger than any heading");
});

test("every title says how the home stands, and is never only his name", () => {
  assert.notEqual(site.title, site.name);
  for (const f of real) assert.ok(read(f).match(/<title>([^<]*)<\/title>/)[1].endsWith(site.title + says.tag), f);
});

test("programs are told whose site this is: by drasticstatic, only about Eric Osborne", { skip: standing === "theirs" && "nobody is named once the keys are his" }, () => {
  for (const f of real) {
    const html = read(f);
    assert.match(html, /<meta name="author" content="drasticstatic"/, f);
    assert.match(html, /<meta name="publisher" content="drasticstatic"/, f);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(data.author.name, "drasticstatic", f);
    assert.equal(data.publisher.name, "drasticstatic", f);
    assert.equal(data.about.name, "Eric Osborne", f);
    assert.deepEqual(data.about.sameAs, ["https://ericsosborne.com/"], f);
  }
});

test("the files for people and for agents say the same as the notice", whileUnofficial, () => {
  const said = stands.replace("Eric Osborne ", "");
  for (const f of ["out/humans.txt", "out/llms.txt", "UNOFFICIAL.md"]) assert.ok(readFileSync(f, "utf8").includes(said.slice(0, -1)), f);
  assert.match(readFileSync("AGENTS.md", "utf8"), /own agents/);
});

test("his monogram and this home's key are never mixed", () => {
  for (const f of pages) for (const m of words(read(f)).matchAll(/\b(ESO|EROS)\b[^.;]*/g)) assert.match(m[0], m[1] === "ESO" ? /^ESO is Eric Osborne’s own monogram/ : /^EROS is only the key/, f);
});

test("nothing is promised, and nothing reads as his agreement", () => {
  for (const f of pages) assert.doesNotMatch(words(read(f)).replaceAll("has not agreed to anything", " "), /coming soon|stay tuned|under construction|\bagreed\b|partnered|approved|\bofficial\b/i, f);
});

test("every line names a page that was read, and that page is on the site", () => {
  const lines = [...published.ownPages, ...published.elsewhere, published.church, ...published.dates];
  const all = real.map(read).join(" ");
  for (const line of lines) {
    assert.ok(line.words || line.plain, line.name ?? line.when);
    for (const key of [line.from].flat()) assert.ok(all.includes(published.sources[key].href), `${line.name ?? line.when}: ${key}`);
  }
  for (const s of Object.values(published.sources)) assert.match(s.read, /^[A-Z][a-z]+ \d{1,2}, 20\d\d$/);
});

test("the book is named as its product page names it, with the plain address", () => {
  const { title, subtitle, author, publisher, published: day, buy } = published.book;
  const text = words(read("book/index.html"));
  for (const part of [title, subtitle, author, `${publisher}, ${day}`]) assert.ok(text.includes(part), part);
  assert.equal(buy.href, "https://www.amazon.com/dp/B0HPM7NNV5"); // no referral code
});

test("no count, price, dose, cure, arrest or family, and no email address or phone number", () => {
  for (const f of pages) {
    const text = words(read(f)).replaceAll(published.book.isbn, " ");
    assert.doesNotMatch(text, /\d,\d{3}|\$ ?\d|\bdos(e|es|age)\b|\b(heal|heals|cure|cures|treats)\b|\barrest|\bwife\b|\bchildren\b|\bguarantee/i, f);
    assert.doesNotMatch(read(f), /mailto:|tel:|[\w.+-]+@[\w-]+\.(com|org|net)\b/i, f);
    assert.doesNotMatch(text, /\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/, f);
  }
});

test("give is a page and a window with the same words, and shows no wallet or handle", () => {
  for (const f of real) assert.match(read(f), /<dialog[^>]*aria-labelledby="give-window"/, f);
  assert.ok(words(read("give/index.html")).split("publishes no way to give to him").length === 3); // once on the page, once in the window
  for (const f of pages) assert.doesNotMatch(words(read(f)), /0x[0-9a-f]{6}|\bbc1|venmo|paypal|cash ?app|zelle|bitcoin/i, f);
});

test("no form, no frame, no cookie, and no picture of anyone", () => {
  for (const f of pages) assert.doesNotMatch(read(f), /<form|<iframe|<input|<img|<picture|document\.cookie|localStorage/i, f);
  const files = readdirSync("out", { recursive: true }).concat(readdirSync("public", { recursive: true }));
  assert.deepEqual(files.filter((f) => /\.(jpe?g|png|webp|avif|gif|heic)$/i.test(f)), []);
});

test("the foot is on every page, with the cookie's place, his own site first, and the files that draw the cookie and the two round buttons", () => {
  for (const f of real) {
    const html = read(f);
    const foot = html.slice(html.indexOf('<footer class="foot"'), html.indexOf("</footer>"));
    assert.match(foot, /data-cookie=""/, f);
    assert.equal(foot.match(/<a [^>]*href="([^"]+)"/)?.[1], site.door.href, f);
  }
  for (const f of ["cookie/remembers.js", "cookie/cookie.js", "nav/nav.js"]) assert.ok(readFileSync(path.join("out", f), "utf8").length > 500, f);
  // they are the shared patterns at the versions with both ways to move, on the page and in the card
  assert.match(readFileSync("out/cookie/cookie.js", "utf8"), /version: "1\.[2-9]/);
  assert.match(readFileSync("out/nav/nav.js", "utf8"), /Back to the top[\s\S]*To the foot of the page/);
  // the one thing kept is on the cookie's list, under its real name
  const kept = readFileSync("src/components/Notice.tsx", "utf8").match(/K="([^"]+)"/)[1];
  assert.ok(readFileSync("out/cookie/remembers.js", "utf8").includes(`key: "${kept}"`));
});

test("the files the README and the rules carry say it is public, unofficial and his to keep or gone", whileUnofficial, () => {
  for (const f of ["README.md", "UNOFFICIAL.md"]) {
    const text = readFileSync(f, "utf8");
    assert.ok(text.indexOf("Unofficial") >= 0 && text.indexOf("Unofficial") < 80, f);
    const word = text.search(/One word from Eric Osborne keeps it or closes it/);
    assert.ok(word >= 0 && word < 1400 && /becomes Eric Osborne's only if Eric Osborne takes the keys/.test(text), f);
  }
});
