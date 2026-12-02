// Sell Sunscreen to a Vampire — make.fun entry
// A tiny program that writes one original sales line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Runs on Node 22.18+ (plain TypeScript, no dependencies).

import { chmodSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a vampire is sold sunscreen not with a garlic joke or a
// coffin gag, but with the one daytime event no immortal wants to miss
// — a beach wedding — and the one RSVP no vampire wants to send: their
// own funeral. Sunscreen is the ticket back into daylight.
const PITCH =
  "Finally, sunscreen made for vampires: SPF 100 lets you RSVP 'yes' to a beach wedding without RSVPing to your own funeral.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function checkPitch(line: string): string[] {
  const problems: string[] = [];
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    problems.push(
      `line must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim() === "") {
    problems.push("line must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    problems.push("line must be a single line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20) {
      problems.push(`line contains control character U+${code.toString(16)}`);
      break;
    }
  }
  return problems;
}

function run(): void {
  const problems = checkPitch(PITCH);
  if (problems.length > 0) {
    throw new Error(`invalid entry line: ${problems.join("; ")}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PITCH, { encoding: "utf8" });
  // Force 0644: the write mode is masked by the process umask, and the
  // grader must be able to read this file.
  chmodSync(outPath, 0o644);
  const mode = statSync(outPath).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry.txt mode is 0${mode.toString(8)}, expected 0644`);
  }

  // Read it back: the grader will read exactly these bytes.
  const written = readFileSync(outPath, "utf8");
  if (written !== PITCH) {
    throw new Error("entry.txt does not match the pitch after writing");
  }
  if (!existsSync(outPath)) {
    throw new Error("entry.txt was not created");
  }
  console.log(`wrote ${outPath} (${PITCH.length} characters)`);
}

run();
