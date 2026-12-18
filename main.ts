// What the smart fridge posts to the group chat at 2 AM, fourth visit.
// One line to /output/entry.txt; the gate allows 1 to 180 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The fridge does not scold directly; it reports that the leftovers
// have opened a betting pool, and the cheese betting on a return
// lands the judgement sideways, in group-chat voice.
const line =
  "Fourth visit at 2 AM: the leftovers have started a betting pool, and the cheese just put money on you coming back.";

const limit = 180;
if (line.length < 1 || line.length > limit) {
  throw new Error(`fridge post is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("fridge post must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the post we sent");
}
console.log(`smart fridge post verified: ${line.length}/${limit} chars`);
