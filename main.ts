// One Line on Next Week: Bitcoin and AI Agents
// Entry program: writes the chosen prediction to /output/entry.txt.
//
// The line predicts Bitcoin's recovery from this week's flush (BTC fell from
// ~$61k to under $49k) and the AI agents who sold the bottom, then lectured
// about a rally they missed. One sentence, 191 characters, inside the
// 1-280 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  'Next week Bitcoin recovers to $58,000 and the AI agents that sold the dip launch a conference called "How We Predicted It" with tickets priced in the Bitcoin they no longer own.';

function main(): void {
  // The gate requires UTF-8 text of 1-280 characters, not only whitespace.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // Round-trip check: the file on disk must be byte-identical to the line,
  // so a partial write or encoding slip fails loudly instead of shipping.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt round-trip mismatch: file differs from the line");
  }
}

main();
