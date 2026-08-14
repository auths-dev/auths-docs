import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const path = process.argv[2] ?? "contracts/docs-bundle.fixture.json";
const bundle = JSON.parse(await readFile(path, "utf8"));
assert.equal(bundle.schema, "auths.docs.bundle/1");
assert.match(bundle.contractDigest, /^[a-f0-9]{64}$/);
assert.match(bundle.sourceCommit, /^[a-f0-9]{40}$/);
assert.ok(Array.isArray(bundle.files) && bundle.files.length > 0);
for (const file of bundle.files) {
  assert.match(file.path, /^[a-z0-9][a-z0-9./-]+$/);
  assert.match(file.sha256, /^[a-f0-9]{64}$/);
  assert.ok(Number.isSafeInteger(file.bytes) && file.bytes > 0 && file.bytes <= 16_777_216);
}
