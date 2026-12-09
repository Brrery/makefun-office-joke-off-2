import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke, exactly one sentence, under 200 characters.
const joke =
  "My performance review said I need to be more visible, so I started replying-all to everything and now I'm visible to legal too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
