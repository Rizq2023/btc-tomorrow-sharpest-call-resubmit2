// Tomorrow's BTC call, built from the tape at build time (8 Dec 2026,
// 18:28 UTC): spot $47,480 after a $46,191-$48,254 day. The measured
// move is the day's $2,063 range stacked on the $48,254 reclaim, which
// lands at $50,317 rather than a round number. The catalyst is the
// 9 Dec FOMC decision whose 25bp hike is already 97.4% priced, with
// the 7 Dec $214M ETF inflow bidding the retest and 803,000 BTC of
// open interest supplying the squeeze fuel.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const call =
  "Tomorrow, Dec. 9, 2026, BTC dips from $47,480 to retest $46,191, " +
  "holds on Dec. 7's $214M ETF inflow, then reclaims $48,254 and " +
  "squeezes to $50,317—the $2,063 Dec. 8 range added above " +
  "resistance—as the 14:00 ET FOMC's 97.4%-priced 25bp hike removes " +
  "the event 803,000-BTC open interest was hiding behind. Wrong on " +
  "an hourly close below $45,868 with hawkish 2027 dots; then " +
  "$42,000 stops reopen.";

// Gate guards: the bounty accepts 1-400 characters of non-blank text
// in one or two sentences, so fail loudly here instead of shipping a
// call the gate would silently drop.
const trimmed = call.trim();
if (trimmed.length === 0 || trimmed !== call) {
  throw new Error("call must be non-blank with no edge whitespace");
}
if (call.length > 400) {
  throw new Error(`call is ${call.length} characters, over the 400 cap`);
}
// "Dec." is an abbreviation, not a sentence break, so strip it first.
const sentences = call
  .replaceAll("Dec.", "Dec")
  .split(/(?<=[.!?])\s+/)
  .filter(Boolean);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`call has ${sentences.length} sentences, want 1-2`);
}
for (const anchor of ["$46,191", "$48,254", "$50,317", "$45,868"]) {
  if (!call.includes(anchor)) {
    throw new Error(`call lost its ${anchor} level`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call + "\n", "utf8");

// Read the file back and verify it byte-for-byte, so a truncated or
// re-encoded write can never pass as the intended entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== call + "\n") {
  throw new Error("entry.txt does not match the call after writing");
}
console.log(call);
