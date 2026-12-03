// One-Line Office Joke Laugh-Off — entry: one joke, one line, 1-200 chars.
// Written to /output/entry.txt as UTF-8 with no trailing newline.
//
// HOW THE LINE WAS CHOSEN
// The judge weighs, in order: (1) office life at the centre — meeting,
// manager, deadline, cubicle or commute; (2) a real laugh on first read;
// (3) a FRESH twist — printer / meeting / Monday material is explicitly
// downgraded; (4) one tight line where every word works; (5) lands instantly
// for anyone in an open-plan office this year.
//
// Shortlist, scored against that brief (all rejected lines are documented
// here so the choice is auditable, none of them is shipped):
//  1. Thermostat war — "Facilities set the thermostat to arctic again, so
//     our stand-up meeting is literally everyone standing up to stay warm."
//     REJECTED: the stand-up pun is a groaner, and the joke explains itself.
//  2. Microwave fish — "Someone microwaved fish at 9 a.m., and now our
//     open-plan office smells like a seafood market with a deadline."
//     REJECTED: vivid and fresh, but the laugh is the smell, not the office
//     absurdity; the deadline is bolted on instead of structural.
//  3. Shared fridge — "Someone labelled their lunch DO NOT TOUCH in the
//     shared fridge, and I respect it: it's the only boundary this company
//     enforces." REJECTED: "boundary" lands soft, second clause drags.
//  4. Reply-all — "Dave hit reply-all to 400 people to say thanks, and now
//     the thread has its own HR investigation." REJECTED: reply-all is
//     well-trodden; a practised reader has met this twist before.
//  5. Commute to video-call the next cubicle — CHOSEN. It puts TWO of the
//     judge's centre subjects in one line (commute + cubicle), and the twist
//     is pure 2026 office absurdity: you travel to sit next to someone you
//     then meet on a screen. No printer, no meeting-that-could-be-an-email,
//     no Monday, no "per my last email". The number 47 is concrete and
//     specific — it makes the line un-copyable and un-duplicable — and the
//     verb "sit in traffic" (revised from "drive through traffic") puts the
//     reader in the wasted time instead of narrating it.
//
// WHY IT IS FUNNY: the setup promises a commute story and the punchline
// reveals the commute bought nothing — the colleague is one cubicle away.
// The distance travelled (47 minutes) versus the distance bridged (one
// cubicle wall) is the whole joke, and it needs no explanation afterwards.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "I sit in traffic for 47 minutes every morning just to video-call the woman in the next cubicle.";

// --- validation -----------------------------------------------------------
// The gate is 1-200 chars, one line, not only whitespace. On top of that we
// enforce the brief's own quality bars, so a bad line fails here loudly
// instead of reaching the judge: at most 30 words (tight line, every word
// works), no double spaces, ends on a full stop (the punchline lands, then
// stops — no explanation afterwards), and none of the recycled material the
// brief explicitly downgrades: printer, Monday, "per my last email",
// "meeting that could have been an email", "case of the Mondays".
const BANNED_CLICHES = [
  "printer",
  "monday",
  "per my last email",
  "could have been an email",
  "case of the mondays",
];

function validateJoke(joke: string): void {
  if (joke.length < 1 || joke.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${joke.length}`);
  }
  if (joke.trim().length === 0) throw new Error("joke must not be only whitespace");
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  const words = joke.split(" ").filter(Boolean);
  if (words.length > 30) throw new Error(`joke too wordy: ${words.length} words`);
  if (joke.includes("  ")) throw new Error("joke has a double space");
  if (!joke.endsWith(".")) throw new Error("joke must end on a full stop");
  for (const banned of BANNED_CLICHES) {
    if (joke.toLowerCase().includes(banned)) {
      throw new Error(`joke recycles banned cliche: ${banned}`);
    }
  }
}

function writeEntry(joke: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", joke, "utf8");
  // Verify: byte-identical round trip, read back as text AND as raw bytes,
  // and confirm there is no trailing newline the gate would count.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== joke) throw new Error("round-trip mismatch");
  const bytes = readFileSync("/output/entry.txt");
  if (bytes.length !== Buffer.byteLength(joke, "utf8")) {
    throw new Error("byte length mismatch");
  }
  if (back.endsWith("\n")) throw new Error("entry must not end with a newline");
  const words = joke.split(" ").filter(Boolean).length;
  console.log(`OK: ${joke.length} characters, ${bytes.length} bytes, ${words} words`);
  console.log(joke);
}

validateJoke(JOKE);
writeEntry(JOKE);
