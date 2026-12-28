/*
 * npm run check-standings: builds and tests this site at each of the three standings (src/data/standing.ts), then puts the file back.
 * Run it on a copy or a clean checkout. If it is stopped halfway, `git diff src/data/standing.ts` shows what to undo.
 */
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/data/standing.ts";
const before = readFileSync(FILE, "utf8");
const run = (...args) => spawnSync("npm", args, { stdio: "inherit" }).status === 0;
const results = [];
try {
  for (const at of ["with-permission", "theirs", "unofficial"]) {
    let text = before.replace(/(export const standing = )"[a-z-]+"/, `$1"${at}"`);
    if (at === "theirs") text = text.replace(/export const theirWords = "[^"]*"/, 'export const theirWords = "A line to test with."');
    writeFileSync(FILE, text);
    /* The files no build writes (humans.txt, llms.txt) are moved by the lab's script, so their two tests are told which standing they hold. */
    process.env.FILES_STAND_AT = before.match(/export const standing = "([a-z-]+)"/)[1];
    results.push(`${at}: ${run("run", "build") && run("test") ? "passed" : "FAILED"}`);
  }
} finally {
  writeFileSync(FILE, before);
}
console.log(results.join("\n"));
if (results.some((r) => r.endsWith("FAILED"))) process.exitCode = 1;
