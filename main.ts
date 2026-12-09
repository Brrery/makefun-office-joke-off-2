import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke, exactly one sentence, under 200 characters.
const joke =
  "My performance review said I need to be more visible, so I started replying-all to everything and now I'm visible to legal too.";

// The gate requires 1-199 characters; fail loudly instead of submitting an invalid entry.
if (joke.length < 1 || joke.length > 199) {
  throw new Error(`joke must be 1-199 characters, got ${joke.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, joke, "utf8");
