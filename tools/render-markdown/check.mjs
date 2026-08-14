import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(new URL("../..", import.meta.url).pathname);
const manifest = JSON.parse(await readFile(path.join(root, "public/reference-manifest.json"), "utf8"));
for (const surface of manifest.surfaces) await access(path.join(root, "public", surface.source));
const llms = await readFile(path.join(root, "public/llms.txt"), "utf8");
for (const source of ["/sdk.md", "/reference/runtime-api.md"]) assert.ok(llms.includes(source));
const full = await readFile(path.join(root, "public/llms-full.txt"), "utf8");
assert.ok(full.length < 50_000);
assert.doesNotMatch(full, /private key|BEGIN [A-Z ]+ KEY|gho_/i);
