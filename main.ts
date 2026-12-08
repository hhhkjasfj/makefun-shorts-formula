// Best AI Shorts Formula — make.fun entry
// A program that writes a condensed, reusable AI Shorts formula to
// /output/entry.txt (1-280 UTF-8 chars).
// Node 22, no dependencies. Run: node main.ts [--example "<Short title>"]
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const BASE =
  "HOOK 0-2s: bold visual + 1 line + open gap. " +
  "CAPTIONS: word-by-word, lower-center, verbs & numbers. " +
  "RETENTION: beat every 3s, re-hook 15s, end loops to start. " +
  "STACK: TTS 1.1x, auto-caps, jump cuts. " +
  "EX 'AI Farmed a Testnet While I Slept': hook '$0 overnight', re-hook 'a bug'.";

function exampleTitle(): string {
  const i = process.argv.indexOf("--example");
  return i >= 0 && process.argv[i + 1]
    ? process.argv[i + 1]
    : "AI Farmed a Testnet While I Slept";
}

const formula = BASE.replace(
  "AI Farmed a Testnet While I Slept",
  exampleTitle(),
);

// The entry gate is 1-280 chars: refuse to write anything outside it, so a
// long --example title can never silently produce an invalid entry.
if (formula.length < 1 || formula.length > 280) {
  throw new Error(`formula is ${formula.length} chars, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
// Atomic write: write to a temp file first, then rename, so a crash can never
// leave a half-written entry.txt behind. Then read it back and verify the
// bytes on disk are exactly the formula (no trailing newline added).
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, formula, "utf8");
renameSync(TMP, "/output/entry.txt");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== formula) {
  throw new Error("entry.txt does not match the formula");
}
console.log(formula);
