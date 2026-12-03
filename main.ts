// The One Percent Excuse — make.fun entry (u-pad1221-the-one-percent-excuse-81abf91a).
// Writes exactly one line to /output/entry.txt: the excuse a laptop gives
// for dying at one percent battery. Node 22 stdlib only, no network,
// no randomness, no clock — the output is byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My final 1% went to keeping your 47 Chrome tabs alive. You're welcome. Goodbye.";

// Gate guard: the entry must be 1–200 characters and not only whitespace,
// on a single line — refuse to write anything that would fail the gate.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("entry fails the 1–200 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
