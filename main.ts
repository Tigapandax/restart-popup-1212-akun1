import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Restart Required to Install Updates: I watched you open 40 tabs and save nothing for 6 hours. I restart in 5 minutes. Choose your losses.";

function gate(t: string): boolean {
  const n = [...t].length;
  if (n < 1 || n > 199) return false;
  if (t.trim().length === 0) return false;
  if (!t.includes("Restart Required")) return false;
  if (!t.includes("40")) return false;
  if (!t.toLowerCase().includes("tab")) return false;
  return true;
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(gate(entry), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("Restart Required 40 tab " + "x".repeat(199)), "overlong must fail");
assert(!gate("Please restart your computer to finish updating."), "incomplete must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
const back = readFileSync(outPath, "utf8");
assert(back === entry, "read-back must be identical");

console.log(entry);
console.log([...entry].length);
