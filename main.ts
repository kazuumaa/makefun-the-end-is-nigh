import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY =
  "The world ends on December 31st, 2099, when the universe's free trial expires and nobody remembered to renew the subscription.";

mkdirSync(OUTPUT_DIR, { recursive: true });

// Gate validation: the entry must be 1-200 characters, a single line,
// and name both a doomsday date and a funny reason.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
