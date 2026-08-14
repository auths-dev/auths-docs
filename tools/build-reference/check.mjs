import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../../public/reference-manifest.json", import.meta.url), "utf8"));
assert.equal(manifest.schema, "auths.docs.reference-manifest/1");
assert.match(manifest.contractDigest, /^[a-f0-9]{64}$/);
assert.equal(new Set(manifest.operations.map((item) => item.id)).size, 5);
assert.equal(new Set(manifest.endpoints).size, manifest.endpoints.length);
for (const value of [...manifest.operations, ...manifest.endpoints].map((item) => item.id)) assert.match(value, /^auths\.[a-z0-9.-]+\/[1-9][0-9]*$/);
assert.ok(manifest.pages.length > 80);
assert.equal(manifest.claims.length, 8);
