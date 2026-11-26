import * as fs from "node:fs";
import * as path from "node:path";

// Rejected Olympic Sports: one funny single-line sport the Olympics
// turned down. The line must be 1-200 characters, a single line.
const entry =
  "Competitive Wi-Fi Password: athletes race to the router, guess the password, connect first; the loser watches the opening ceremony buffer on one bar.";

// Self-check against the competition gate before writing: fail loudly
// instead of writing an invalid entry.
function validateEntry(text: string): void {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (codePoints < 1 || codePoints > 200) {
    throw new Error(`entry must be 1-200 code points, got ${codePoints}`);
  }
}

function writeEntry(text: string, outDir: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

validateEntry(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(entry, outDir);
