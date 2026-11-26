// Entry for post-x-promote-make-your-own-bounty-01 (Node 22, standard library only).
//
// The entry itself is the post on X: one post of the entrant's own quoting or
// linking make.fun's make-your-own-bounty post, with a photo of its own and
// the play code in its text. All this program does is hand the post's address
// to the gate, by copying POST.json from the repository root into the output
// directory. It reads no network, no clock and no file outside the repo, so
// its two runs write the same bytes.
//
// Local run (the grader uses /bot and /output instead):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read the post address, make sure it is a JSON object carrying a url
// string, then write it out unchanged. Any failure stops with a message.
const sourcePath = join(BOT_DIR, "POST.json");
const targetPath = join(OUTPUT_DIR, "POST.json");

mkdirSync(OUTPUT_DIR, { recursive: true });

let text: string;
try {
  text = readFileSync(sourcePath, "utf8");
} catch (err) {
  console.error(`cannot read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  console.error("POST.json must be a JSON object with a string url field");
  process.exit(1);
}

writeFileSync(targetPath, text);

