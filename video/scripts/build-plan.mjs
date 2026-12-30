// Writes plan/build-order.md: which files each part adds or changes, read from the git tags.
//   node video/scripts/build-plan.mjs
import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";

const TYPE_LIMIT = 40; // a new file up to this long is typed on screen
const video = new URL("..", import.meta.url);
const git = (...args) => execFileSync("git", args, { cwd: video, encoding: "utf8" });

// Not taught on screen: notes, lock files, and the experiments from before chapter 1.
const SKIP = /^(docs\/|video\/|spikes\/|README|GOTCHAS|FEASIBILITY)|lock/;
const EMPTY = "4b825dc642cb6eb9a060e54bf8d69288fbee4904"; // git's name for "no files at all"

const tags = git("tag", "--list", "ch[0-9][0-9]").trim().split("\n");
const titles = Object.fromEntries(tags.map((t) => [t, git("tag", "-l", "--format=%(contents:subject)", t).trim()]));

let out = "# Build order\n\nMade by `node video/scripts/build-plan.mjs` from the git tags. Do not edit it.\n";
out += "Inside a part, the order on screen is the one in that part's `audio.md`.\n";
tags.forEach((tag, i) => {
  const from = i === 0 ? EMPTY : tags[i - 1];
  const status = git("diff", "--no-renames", "--name-status", from, tag, "--", ":/").trim().split("\n");
  const counts = git("diff", "--no-renames", "--numstat", from, tag, "--", ":/").trim().split("\n");
  out += `\n## ${titles[tag]}\n\n| File | Mode | Lines |\n|---|---|---:|\n`;
  status.forEach((line, n) => {
    const [kind, file] = line.split("\t");
    const [plus, minus] = counts[n].split("\t");
    if (SKIP.test(file)) return;
    const binary = plus === "-";
    const mode = kind === "D" ? "DELETE" : binary ? "ASSET" : kind === "M" ? "GROWS" : plus <= TYPE_LIMIT ? "TYPE" : "SHOW";
    const lines = binary ? "" : kind === "M" ? `+${plus} −${minus}` : kind === "D" ? `−${minus}` : plus;
    out += `| \`${file}\` | ${mode} | ${lines} |\n`;
  });
});
writeFileSync(new URL("plan/build-order.md", video), out);

const written = readdirSync(new URL("parts", video)).length;
console.log(`${tags.length} chapters in plan/build-order.md, ${written} parts in parts/`);
