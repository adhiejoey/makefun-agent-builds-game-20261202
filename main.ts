// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (round of 2 December 2026). Node 22, standard library only. It does one
// thing: copy POST.json from the repository root into the output directory,
// so the gate can read the X post address this entry hands in. The entry
// itself is the post: a short video of an AI coding agent (Antigravity CLI,
// running Gemini 4 Hydrogen) building the browser game Comet Courier from a
// single prompt, posted natively on X with make.fun / @makefunai and the play
// code in its text. The house reads the post's views and interactions from X;
// nothing this program writes about the post is scored.
//
// Validation, before any copy happens: POST.json must parse as JSON and hold
// a `url` string, and that URL must start with `https://x.com/` — the post
// address the gate reads. Any failure exits non-zero with a clear error and
// writes nothing, so a bad POST.json can never be handed in silently.
//
// Local rehearsal, the same way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Afterwards out/POST.json is byte for byte this repository's POST.json.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// In the grader's container these are /bot and /output; outside it the
// environment variables stand in for them, defaulting to the same paths.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate POST.json before copying: it must parse as JSON and hold a `url`
// string. Anything else is a broken hand-in, so fail loudly and write nothing.
let postUrl: string;
try {
  const parsed: unknown = JSON.parse(readFileSync(join(BOT_DIR, 'POST.json'), 'utf8'));
  if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
    throw new Error('POST.json must be a JSON object with a `url` string');
  }
  postUrl = (parsed as { url: string }).url;
} catch (err) {
  console.error(`Invalid POST.json in ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// The gate reads the post address from this URL, so it must be an X post
// address. Anything else would be handed in and scored as nothing.
if (!postUrl.startsWith('https://x.com/')) {
  console.error(`Invalid post URL in POST.json: ${postUrl} (must start with https://x.com/)`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json out of ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
