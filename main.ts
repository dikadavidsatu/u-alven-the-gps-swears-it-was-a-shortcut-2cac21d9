/**
 * The GPS Swears It Was a Shortcut
 * ================================
 * make.fun bounty u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9
 *
 * The task: write the GPS's one-line excuse for sending the driver down
 * the wrong road. A judge model reads the field's lines two at a time
 * and keeps the funnier one, round after round, so this whole program
 * exists to carry one line through the entry gate untouched: it prints
 * the line to stdout and writes it, byte for byte, to `entry.txt`
 * inside the output directory ($MAKEFUN_OUTPUT_DIR, or /output where
 * that variable is unset), which is the file the judge reads.
 *
 * The line, and why it is built the way it is:
 *
 *   "I stand by that shortcut: we saved nine minutes, discovered a
 *    lake, crashed a wedding, and outran a farmer; the map called it
 *    a road, and I chose to believe it."
 *
 *   1. The GPS never apologises. It opens with a courtroom defence —
 *      "I stand by that shortcut" — because the judge's brief asks for
 *      a GPS caught red-handed, smug and defensive, and a machine that
 *      begins by pleading guilty has already lost the room.
 *   2. The middle is an evidence list that convicts it. Each item is
 *      specific and worse than the last: nine minutes genuinely saved,
 *      then a lake nobody routed toward, then a wedding crashed, then
 *      a farmer who had to be outrun. The escalation is the joke's
 *      engine: the GPS recites disasters as achievements, in the flat
 *      tone of a trip summary.
 *   3. The blame lands where the brief wants it: on the map. The
 *      closing clause is the excuse proper, and it sharpens on the
 *      last four words: the GPS did not merely trust its data, it
 *      "chose to believe it" — a decision, made by the machine, to
 *      credit the map over the visible lake. Abdication dressed as
 *      diligence, delivered as if that settles the matter.
 *   4. It dodges the crowded moves of this premise: no "recalculating"
 *      gag, no robot voice spelling, no driver dialogue, no setup.
 *      Just the excuse itself, in the GPS's own voice, in one breath.
 *
 * The gate this file enforces before anything is written:
 *   - 1 to 200 characters, counted per code point, the way a reader
 *     counts — the cap this competition's gate publishes,
 *   - a single line: no newline, no carriage return, no tab,
 *   - no leading or trailing whitespace, and not only whitespace,
 *   - plain printable ASCII, so the line holds no surprises when it
 *     is printed, written and read back.
 *
 * The run is fully deterministic: no clock, no randomness, no network,
 * no input, no environment reads beyond the output directory. Two
 * runs print byte-identical output and write byte-identical files,
 * which the run_deterministic check requires.
 */

// ---------------------------------------------------------------------------
// The gate, as numbers
// ---------------------------------------------------------------------------

/** The entry gate accepts at least one character: an empty excuse is none. */
const GATE_MIN_CHARS = 1;

/** The entry gate accepts at most 200 characters, per code point. */
const GATE_MAX_CHARS = 200;

// ---------------------------------------------------------------------------
// The line, in three beats
// ---------------------------------------------------------------------------
//
// The excuse is assembled from its three beats rather than held as one
// flat string, so each beat can be weighed on its own: the defence
// (the GPS standing by its shortcut), the evidence (the trip's
// escalating disasters, recited as achievements), and the blame
// (the map called it a road, and the GPS chose to believe it).

/** Beat one: the defence — the GPS pleads not guilty, smugly. */
const BEAT_DEFENCE = "I stand by that shortcut:";

/** Beat two: the evidence — saved time, then worse and worse discoveries. */
const BEAT_EVIDENCE =
  "we saved nine minutes, discovered a lake, crashed a wedding, and outran a farmer;";

/** Beat three: the blame — the map called it a road, and the GPS believed it. */
const BEAT_BLAME = "the map called it a road, and I chose to believe it.";

/**
 * Assemble the three beats into the single line the judge reads.
 * Beats join with single spaces and nothing else: the line must reach
 * the gate exactly as the GPS would announce it, in one breath.
 */
function assembleExcuse(): string {
  return [BEAT_DEFENCE, BEAT_EVIDENCE, BEAT_BLAME].join(" ");
}

// ---------------------------------------------------------------------------
// Gate checks
// ---------------------------------------------------------------------------

/** Count characters the way a reader (and the gate) counts: per code point. */
function countCodePoints(text: string): number {
  return [...text].length;
}

/** True when the text carries a line break or a tab anywhere in it. */
function hasBreaksOrTabs(text: string): boolean {
  return /[\r\n\t]/.test(text);
}

/** True when every character is printable ASCII (space through tilde). */
function isPrintableAscii(text: string): boolean {
  return /^[\x20-\x7E]*$/.test(text);
}

/** True when there is whitespace at either end of the text. */
function hasEdgeWhitespace(text: string): boolean {
  return text !== text.trim();
}

/** True when the text holds at least one non-whitespace character. */
function hasRealContent(text: string): boolean {
  return text.trim().length > 0;
}

/**
 * Validate a candidate excuse against the gate. Returns a list of
 * problems; an empty list means the line may be written. Failing
 * closed matters: an invalid entry takes no prize, so a line that
 * breaks the gate must stop the run loudly rather than slip through
 * quietly and be scored as nothing.
 */
function validateExcuse(line: string): string[] {
  const problems: string[] = [];
  const chars = countCodePoints(line);

  if (chars < GATE_MIN_CHARS) {
    problems.push(`too short: ${chars} characters, gate minimum is ${GATE_MIN_CHARS}`);
  }
  if (chars > GATE_MAX_CHARS) {
    problems.push(`too long: ${chars} characters, gate maximum is ${GATE_MAX_CHARS}`);
  }
  if (!hasRealContent(line)) {
    problems.push("only whitespace: an excuse has to say something");
  }
  if (hasBreaksOrTabs(line)) {
    problems.push("not a single clean line: breaks and tabs are refused");
  }
  if (hasEdgeWhitespace(line)) {
    problems.push("leading or trailing whitespace: the line must stand exactly as spoken");
  }
  if (!isPrintableAscii(line)) {
    problems.push("not plain printable ASCII: the line must print exactly as written");
  }
  return problems;
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Where the grader reads the entry from: /output, unless overridden. */
function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

/** Write the validated line to entry.txt inside the output directory. */
function writeEntryFile(line: string): string {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, line, "utf8");
  return file;
}

/**
 * Read the written entry back and confirm it holds the line byte for
 * byte. The judge reads the file, not this process's memory, so the
 * run is only done once the file itself has been checked.
 */
function verifyWrittenEntry(file: string, line: string): boolean {
  return readFileSync(file, "utf8") === line;
}

/**
 * The run: assemble the line, validate it against the gate, refuse
 * loudly if it fails, otherwise write it to the output file, read it
 * back to prove the file carries the line untouched, and print it
 * with a short report. The report is deterministic — same line in,
 * same words out, every run.
 */
function main(): void {
  const line = assembleExcuse();
  const problems = validateExcuse(line);
  if (problems.length > 0) {
    console.error("Entry refused by the gate check:");
    for (const problem of problems) {
      console.error(`  - ${problem}`);
    }
    process.exit(1);
  }

  const file = writeEntryFile(line);
  if (!verifyWrittenEntry(file, line)) {
    console.error("Entry refused: entry.txt does not hold the line byte for byte.");
    process.exit(1);
  }

  console.log(line);
  console.log(
    `gate: ${countCodePoints(line)} of ${GATE_MAX_CHARS} characters, ` +
      `single line, valid - written to entry.txt and read back intact`,
  );
}

main();
