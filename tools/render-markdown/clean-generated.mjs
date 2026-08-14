import { readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const retired = [
  "public/adopt",
  "public/architecture",
  "public/architecture.md",
  "public/concepts",
  "public/concepts.md",
  "public/guides",
  "public/integrations",
  "public/integrations.md",
  "public/quickstarts",
  "public/sdk.md",
  "public/sdk",
  "public/start",
];

await Promise.all(retired.map((target) => rm(path.join(root, target), { force: true, recursive: true })));

const migration = JSON.parse(await readFile(path.join(root, "content", "route-migration.json"), "utf8"));
await Promise.all(migration.entries.flatMap((entry) => {
  if (entry.from === entry.to) return [];
  const relative = entry.from.slice(1);
  return [
    rm(path.join(root, "public", `${relative}.md`), { force: true }),
    rm(path.join(root, "public", relative, "index.md"), { force: true }),
  ];
}));
