// Phone Dies at 1%: One-Line Joke Contest
// Node 22 program: validates the joke, then writes it
// to the grader's entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke performs itself: the line dies mid-word,
// exactly like the goodbye text it describes. The
// charger across the room is the panic everyone knows.
const JOKE =
  "At 1% my phone becomes honest: it shows me the charger " +
  "across the room, my 2% courage, and exactly which text " +
  "I'll never finish typ—";

const LIMIT = 140;

function validate(text: string): void {
  if (!text.trim()) throw new Error("joke must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`joke is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("joke must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(JOKE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), JOKE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", JOKE, "utf8");
  } catch {
    // Primary directory already holds the entry.
  }
}
console.log(JOKE);
console.log(`entry.txt holds the joke (${JOKE.length}/${LIMIT} chars)`);
