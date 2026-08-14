import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../../public/reference-manifest.json", import.meta.url), "utf8"));
assert.equal(manifest.schema, "auths.docs.reference-manifest/1");
assert.deepEqual(manifest.surfaces.map((surface) => surface.kind), ["sdk-reference", "runtime-api-reference"]);
assert.equal(new Set(manifest.operations).size, 5);
assert.equal(new Set(manifest.endpoints).size, manifest.endpoints.length);
for (const value of [...manifest.operations, ...manifest.endpoints]) assert.match(value, /^auths\.[a-z0-9.-]+\/[1-9][0-9]*$/);
