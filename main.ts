import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fixed: the 7:42 AM alarm in Jakarta now snoozes you for 9 minutes after the third tap.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
