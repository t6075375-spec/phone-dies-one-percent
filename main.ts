// Phone Dies at 1%: One-Line Joke Contest — entry program.
//
// Writes exactly one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line is 132 characters, inside the gate
// (1-140 characters, UTF-8, not only white space).
//
// The line:
//   At 1% my phone becomes honest: it shows me the charger across the room, my 2% courage, and exactly which text I'll never finish typ—
//
// Why it works: The joke performs itself: the line dies mid-word, exactly like the text it describes. The charger across the room is the lived-in panic detail.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "At 1% my phone becomes honest: it shows me the charger across the room, my 2% courage, and exactly which text I'll never finish typ—";
const MAX_CHARS = 140;

function checkLine(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  return target;
}

function main(): void {
  checkLine(LINE);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  if (primaryDir !== "/output") {
    try { written.push(writeEntry("/output")); } catch { /* primary already holds it */ }
  }
  for (const path of written) console.log(`wrote ${path} (${LINE.length} characters)`);
  console.log(LINE);
}

main();
