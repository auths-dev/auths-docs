import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../../public/releases/deployment-manifest.example.json", import.meta.url), "utf8"));
assert.equal(manifest.schema, "auths.docs.deployment/1");
for (const field of ["productCommit", "docsCommit"]) assert.match(manifest[field], /^[a-f0-9]{40}$/);
for (const field of ["contractDigest", "bundleDigest", "staticOutputDigest"]) assert.match(manifest[field], /^[a-f0-9]{64}$/);
assert.ok(Number.isFinite(Date.parse(manifest.promotedAt)));
assert.equal(manifest.priorDeploymentDigest, null);
