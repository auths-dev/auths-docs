import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const expectedEntrypoints = new Set([
  "app/[...slug]/page.tsx",
  "app/page.tsx",
]);

export async function assertRouteOwnership(root) {
  const appDirectory = path.join(root, "app");
  const actualEntrypoints = new Set((await findPageEntrypoints(appDirectory))
    .map((file) => path.relative(root, file).split(path.sep).join("/")));
  const unexpected = [...actualEntrypoints].filter((file) => !expectedEntrypoints.has(file)).sort();
  const missing = [...expectedEntrypoints].filter((file) => !actualEntrypoints.has(file)).sort();
  if (unexpected.length > 0 || missing.length > 0) {
    throw new TypeError([
      "Auths documentation routes must be owned by the custom homepage and canonical content catch-all",
      ...unexpected.map((file) => `unexpected static page: ${file}`),
      ...missing.map((file) => `missing route owner: ${file}`),
    ].join("\n"));
  }
}

async function findPageEntrypoints(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findPageEntrypoints(entryPath));
    else if (entry.isFile() && entry.name === "page.tsx") files.push(entryPath);
  }
  return files;
}

if (process.argv[1] !== undefined && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  await assertRouteOwnership(root);
  process.stdout.write("Documentation route ownership passed\n");
}
