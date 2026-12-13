// Contest: Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I added 400 lines of config so 'hello world' would have feature flags, retries, and a rollback plan — production taught me fear, and fear taught me YAML.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) throw new Error("Read-back failed");
if (entry.includes("\n") || !entry.includes("400 lines of config")) throw new Error("Excuse must stay one line about the config file");
console.log(`Config excuse ready at ${entry.length} characters`);
console.log(entry);
