import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  'My AI coworker cc\'d itself on an email to itself, then replied, "Looping in the team."';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
