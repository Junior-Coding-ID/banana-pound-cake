import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf-8");

// Gate: entry must be 1-1000 characters (UTF-8 characters, not bytes)
// and must not end with a trailing newline.
const charCount = [...text].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(
    `entry gate violated: entry is ${charCount} characters, must be 1-1000 characters`,
  );
}
if (text.endsWith("\n")) {
  throw new Error("entry gate violated: entry must not end with a trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf-8");
