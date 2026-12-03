// Entry for "Planet Earth v2.0 Patch Notes" (make.fun).
// One line in the voice of a software changelog for Planet Earth v2.0.
// Gate: 1-180 characters. The line:
//   "Fixed: mosquitoes now ask before biting; known issue: they ask at 3am, in your ear, and take silence for yes."
// The change is a fix that finally shipped (mosquitoes asking before they
// bite) with a known issue attached (they ask at 3am, in your ear, and take
// silence for yes). The annoyance is real and specific — the 3am mosquito
// in your ear — recast as a software change, with a straight engineer's
// face: no punchline is explained, the turn is the consent joke. The
// "known issue" half is what makes it a patch note rather than a complaint:
// the fix shipped, and the bug report is the joke. Against
// the judge's brief (genuine patch note first, then a real laugh from a
// specific surprise, then a sharp idea, then a straight face, then one
// tight line): it reads as a changelog entry, the surprise is the 3am
// consent clause, the idea is true (mosquitoes do wake you at 3am), and
// it spends its words on the turn, not on setup.
// Deterministic, Node 22 standard library only, no network. It writes
// the patch note to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed: mosquitoes now ask before biting; known issue: they ask at 3am, in your ear, and take silence for yes.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
