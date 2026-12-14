import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// (make.fun u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
// One funny line, at most 200 characters, in the alarm clock's own voice.
//
// Candidates considered (see report for the full comparison):
//  - one-star feedback for three years, so I finally listened
//  - screamed 7:00, 7:09, 7:18, then joined you at 7:27
//  - woke you three times; you hit undo on consciousness
//  - woke the neighbors and the cat; you called it a lullaby
// Final pick: snooze, workers'-comp and thrown-at-the-wall angles are
// crowded in a field of thousands. A therapist and a boundary is a
// fresh, current frame, the punching is pure alarm-clock life, and
// the excuse lands on one word at the end: silence.
const LINE: string =
  "My therapist said screaming at someone who punches me every morning isn't healthy, so at 7:00 I set a boundary: silence.";

// Gate: entry.txt must be one line of English, at most 200 characters.
// We also hold ourselves to: no leading or trailing whitespace.
function assertEntryLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
}

assertEntryLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
