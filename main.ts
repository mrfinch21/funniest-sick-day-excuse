// The Funniest Sick-Day Excuse
// Entry for make.fun bounty u-zeroxfive-the-funniest-sick-day-excuse-37423a36
// Deterministic program: writes one single-line sick-day excuse to /output/entry.txt.
// No network, no randomness, no input. The line is fixed in source so every run
// produces byte-identical output.
//
// The line: a worker's immune system has gone bureaucratic — it filed a formal
// complaint, HR approved it, and the blanket has imposed a no-meetings order.
// The twist lands in the last words (the doctor's note is signed by the cat),
// as the judge's brief asks: fresh idea, half believable, one read, real-person
// voice, no wasted words.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line. Single line, no trailing newline in the counted text:
// the file is written as the line plus one trailing newline (the gate counts
// the text; a single trailing newline keeps it one line).
const LINE =
  "My immune system filed a formal complaint, HR approved it, and my blanket has me under a strict no-meetings order until further notice — doctor's note attached, signed by my cat.";

// Sealed gate, mirrored from RULES.txt / competition.yaml:
// /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function gate(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
  // No wasted words and no sloppy spacing: a real typed message has no
  // leading/trailing space and no double space inside.
  if (line !== line.trim() || line.includes("  ")) {
    throw new Error("gate failed: entry has leading/trailing or double spaces");
  }
}

const OUT = "/output/entry.txt";

gate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE + "\n", "utf8");

// Read-back verify: the file must be byte-identical to what we wrote, and the
// file's own counted text (single trailing newline excluded) must pass the
// gate too — the scorer gates the file, not the in-memory string, so a future
// line edit cannot pass the in-memory gate while failing the file gate.
// Decode the raw bytes strictly as UTF-8 as well: the gate requires UTF-8 text,
// so a file that is not valid UTF-8 must fail here, not on the server.
const raw = readFileSync(OUT);
const written = new TextDecoder("utf-8", { fatal: true }).decode(raw);
if (written !== LINE + "\n") {
  throw new Error("verify failed: /output/entry.txt does not match the entry line");
}
gate(written.replace(/\n$/, ""));

console.log(`wrote ${[...LINE].length} chars to ${OUT}`);
console.log(LINE);
