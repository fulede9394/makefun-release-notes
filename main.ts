// Release Notes From Real Life — one brutally honest changelog line.
//
// The entry is a single changelog line about the snooze-button habit:
// a version bump, a flat factual fix note, concrete numbers, and the
// punchline landing last, exactly like a real release note.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const releaseConfig = {
  // Where the grader collects the artifact (override locally for testing).
  outputDir: process.env.ENTRY_OUTPUT_DIR ?? "/output",
  outputName: "entry.txt",
  minChars: 1,
  maxChars: 160,
};

const releaseLine =
  "v4.1.0: Snooze button now limited to 3 presses. " +
  "User pressed it 7 times, then blamed the alarm. (BUG-0700)";

function validateEntry(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < releaseConfig.minChars) {
    throw new Error("entry is empty");
  }
  if (text.length > releaseConfig.maxChars) {
    throw new Error(
      `entry is ${text.length} chars, over the ${releaseConfig.maxChars} cap`,
    );
  }
  if (trimmed.length === 0) {
    throw new Error("entry is only whitespace");
  }
  // Guard: the gate reads one line, so a stray newline would break it.
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function publishReleaseNote(): void {
  validateEntry(releaseLine);
  mkdirSync(releaseConfig.outputDir, { recursive: true });
  const target = join(releaseConfig.outputDir, releaseConfig.outputName);
  writeFileSync(target, releaseLine, "utf8");
  console.log(`wrote ${target} (${releaseLine.length} chars)`);
}

publishReleaseNote();
