// Sincerely Not Sorry: A Housecat's One-Line Apology
//
// A tiny program with one job: write the one shameless sentence our
// housecat offers after baptising the keyboard in coffee. It takes no
// input, makes no network calls and keeps no state; it just puts the
// apology where the grader looks for it, at /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The apology itself: one sentence, in the cat's voice, with no genuine
// regret anywhere in it. The spill is the human's fault for parking the
// cup where the tail goes, and the punch lands in the last few words.
export const APOLOGY =
  "I'm sorry about the coffee on your keyboard, but it was sitting " +
  "exactly where my tail goes, and frankly the keys needed waking up " +
  "more than you did.";

// The sealed gate the entry must pass: /output/entry.txt holds UTF-8
// text of 1 to 200 characters, and not only white space. We check our
// own line against the same limits before writing it, so a bad line can
// never leave this program quietly.
export const GATE_MIN_CHARS = 1;
export const GATE_MAX_CHARS = 200;

// Where the grader reads the entry from. The harness runs the program
// with /output mounted, so this path is fixed, not configurable.
export const OUTPUT_PATH = "/output/entry.txt";

// A single sentence means exactly one sentence-terminating mark, and it
// sits at the very end. Anything else (a second sentence, a trailing
// fragment, an empty line) would hand the judge a different entry than
// the one we mean to send.
export function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) return false;
  return /[.!?]$/.test(trimmed);
}

// The gate's own shape check: length inside 1..200 characters, and at
// least one character that is not white space.
export function passesGate(text: string): boolean {
  if (text.length < GATE_MIN_CHARS || text.length > GATE_MAX_CHARS) {
    return false;
  }
  return text.trim().length > 0;
}

// Write the apology out. The directory is created if the sandbox has
// not made it yet, the file is written as plain UTF-8 text with no
// trailing newline (the gate counts characters, so the file holds the
// sentence and nothing else), and we refuse to write a line that fails
// either of our own checks instead of shipping a broken entry.
export function writeApology(
  text: string = APOLOGY,
  outPath: string = OUTPUT_PATH,
): string {
  if (!isOneSentence(text)) {
    throw new Error("apology must be exactly one sentence");
  }
  if (!passesGate(text)) {
    throw new Error(
      `apology must be ${GATE_MIN_CHARS}..${GATE_MAX_CHARS} characters`,
    );
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

function main(): void {
  const outPath = writeApology();
  console.log(`wrote ${APOLOGY.length} characters to ${outPath}`);
  console.log(APOLOGY);
}

// Running the file directly is the whole program: there is no server,
// no flag parsing and no second mode.
main();
