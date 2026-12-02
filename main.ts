import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf-8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf-8");
