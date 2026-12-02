// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (round of 2 December 2026). Node 22, standard library only.
//
// The entry itself is a video: Antigravity CLI (Gemini 4 Hydrogen) building
// the browser game Comet Courier from a single prompt, posted natively on X.
// This program only hands the gate the post's address: it reads POST.json
// from the repository root, checks the address really is an X status URL,
// and copies the file unchanged into the output directory. A bad POST.json
// fails loudly and writes nothing, so a broken hand-in can never slip in.
//
// Grader-style rehearsal:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Afterwards out/POST.json is byte for byte this repository's POST.json.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// An X status address: https://x.com/<handle>/status/<numeric id>.
// Handles are 1-15 word characters; the status id is digits only. The
// pattern rejects trailing slashes, query strings, and any other host.
const POST_URL_PATTERN = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;

// In the grader's container these are /bot and /output; the environment
// variables stand in for them when run anywhere else.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Read POST.json. The file must parse as JSON and be an object whose `url`
// field is a non-empty string; anything else is a broken hand-in.
let rawPost: string;
try {
  rawPost = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
} catch {
  fail(`cannot read POST.json in ${BOT_DIR}`);
}
let parsed: unknown;
try {
  parsed = JSON.parse(rawPost);
} catch {
  fail(`POST.json in ${BOT_DIR} is not valid JSON`);
}
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POST.json must be a JSON object');
}
const postUrl = (parsed as { url?: unknown }).url;
if (typeof postUrl !== 'string' || postUrl.length === 0) {
  fail('POST.json must hold a `url` string');
}

// The gate scores the post at this address, so it must be a real X status
// URL — host, handle, and numeric status id, with nothing extra attached.
const match = POST_URL_PATTERN.exec(postUrl);
if (match === null) {
  fail(`post URL is not an X status address: ${postUrl}`);
}
const handle = match[1];
const statusId = match[2];

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));

// Read the copy back and prove it is byte-identical to the source file:
// the gate must read exactly the address that was validated above, not a
// truncated or re-encoded version of it.
const sourceBytes = readFileSync(join(BOT_DIR, 'POST.json'));
const copiedBytes = readFileSync(join(OUTPUT_DIR, 'POST.json'));
if (!sourceBytes.equals(copiedBytes)) {
  fail('output POST.json is not byte-identical to the source');
}

// Human-readable confirmation of what was handed in: the post address,
// who posted it, and where the verified copy landed.
console.log(`Post handed in: ${postUrl}`);
console.log(`  author: @${handle} (status ${statusId})`);
console.log(`  output: ${join(OUTPUT_DIR, 'POST.json')} (${copiedBytes.length} bytes, byte-identical)`);
console.log('POST.json OK');
