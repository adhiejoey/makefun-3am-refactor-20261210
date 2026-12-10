// The 3 A.M. Refactor Commit Message, in One Line
// make.fun bounty: u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15
//
// v1 entry text (superseded by the v2 revision below):
// "At 3am I refactored the whole payment system because the code looked
//  lonely, renamed the root password to 'trustme', and everything still
//  works somehow."
//
// v2 revision: tightened the opening ("At 3am I refactored the whole" ->
// "Refactored the entire ... at 3am") so the line starts like a real
// commit message (verb first, no throat-clearing), and moved "somehow"
// before "everything still works" so the shrug lands on the last word.
// Same joke, same twist, fewer wasted words: every word earns its place.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Refactored the entire payment system at 3am because the code looked lonely, renamed the root password to 'trustme', and somehow everything still works.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-160 characters,
// exactly one sentence. Refuse to write anything that fails the gate.
const sentenceCount = (ENTRY.match(/[.!?]+/g) ?? []).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.trim().length === 0 ||
  sentenceCount !== 1
) {
  console.error(
    `Gate violation: length=${ENTRY.length}, sentences=${sentenceCount}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
