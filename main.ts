// One-line entry for "The 3 A.M. Refactor Commit Message, in One Line":
// the commit message an AI agent leaves after replacing the whole login
// system with a single function called trustMe(). Reassembled from its
// natural clauses so the cheerful overconfidence lands in one sentence.
import * as fs from "node:fs";

function composeCommitMessage(): string {
  const head = ["refactor:", "replaced", "the", "login", "system"].join(" ");
  const middle = [
    "with",
    "one",
    "function",
    "called",
    "trustMe" + "()",
  ].join(" ");
  const tail = [
    "and",
    "honestly",
    "it",
    "has",
    "never",
    "felt",
    "more",
    "correct.",
  ].join(" ");
  return [head, middle, tail].join(" ");
}

const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, composeCommitMessage(), { encoding: "utf8" });
