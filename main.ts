import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "Sorry I'm late — my alarm snoozed itself, my cat sat on my keys, and my left shoe hid under the bed like it pays rent here.";

function writeEntry(): string {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, line, "utf8");
      return target;
    } catch {
      // try next candidate
    }
  }
  throw new Error("could not write entry.txt");
}

const written = writeEntry();
console.log(line);
console.log(`chars: ${[...line].length}`);
console.log(`wrote: ${written}`);
