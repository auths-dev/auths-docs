import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(new URL("../..", import.meta.url).pathname);
const manifest = JSON.parse(await readFile(path.join(root, "examples/scenarios.json"), "utf8"));
assert.equal(manifest.schema, "auths.docs.scenarios/1");
const ids = new Set();
for (const scenario of manifest.scenarios) {
  assert.match(scenario.id, /^auths\.scenario\.[a-z0-9.-]+\/[1-9][0-9]*$/);
  assert.ok(!ids.has(scenario.id), `duplicate scenario ${scenario.id}`);
  ids.add(scenario.id);
  assert.deepEqual(scenario.languages, ["rust", "typescript", "python"]);
  const sources = {
    rust: await readFile(path.join(root, `examples/${scenario.directory}/rust/main.rs`), "utf8"),
    typescript: await readFile(path.join(root, `examples/${scenario.directory}/typescript/main.ts`), "utf8"),
    python: await readFile(path.join(root, `examples/${scenario.directory}/python/main.py`), "utf8"),
  };
  for (const [language, source] of Object.entries(sources)) assert.ok(source.trim(), `${scenario.id} has empty ${language} source`);
  const outcome = JSON.parse(await readFile(path.join(root, `examples/${scenario.directory}/outcome.json`), "utf8"));
  assert.equal(outcome.scenario, scenario.id);
  assert.equal(outcome.kind, scenario.outcome);
}
