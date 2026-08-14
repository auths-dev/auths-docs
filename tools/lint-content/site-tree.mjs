import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { siteSections, siteTree } from "../../app/lib/site-tree.ts";
import { verifiedPageGraph } from "../../app/lib/content-graph.ts";

const ids = new Set(siteTree.map((page) => page.id));
const paths = new Set(siteTree.map((page) => page.path));
assert.equal(ids.size, siteTree.length, "site tree has duplicate identities");
assert.equal(paths.size, siteTree.length, "site tree has duplicate paths");

for (const section of siteSections) {
  assert.equal(siteTree.filter((page) => page.section === section && page.parent === null).length, 1, `${section} must have one root`);
}

for (const page of siteTree) {
  if (page.parent === null) continue;
  const parent = siteTree.find((candidate) => candidate.id === page.parent);
  assert.ok(parent, `${page.id} has a missing parent`);
  assert.equal(parent.section, page.section, `${page.id} crosses section ownership`);
  const visited = new Set([page.id]);
  let current = parent;
  while (current) {
    assert.ok(!visited.has(current.id), `${page.id} participates in a cycle`);
    visited.add(current.id);
    current = current.parent ? siteTree.find((candidate) => candidate.id === current.parent) : undefined;
  }
}

for (const page of verifiedPageGraph.pages) {
  assert.equal(siteTree.filter((candidate) => candidate.id === page.id).length, 1, `${page.id} must occur once in the tree`);
  assert.equal(siteTree.find((candidate) => candidate.id === page.id)?.path, page.path, `${page.id} has a non-canonical path`);
}

const migration = JSON.parse(await readFile(new URL("../../content/route-migration.json", import.meta.url), "utf8"));
assert.equal(migration.schema, "auths.docs.route-migration/1");
const oldPaths = new Set(migration.entries.map((entry) => entry.from));
assert.equal(oldPaths.size, migration.entries.length, "route migration has duplicate sources");
for (const entry of migration.entries) {
  assert.ok(["retained", "replaced", "merged", "deleted"].includes(entry.disposition), `invalid migration disposition for ${entry.from}`);
  if (entry.disposition === "deleted") assert.equal(entry.to, null);
  else assert.ok(paths.has(entry.to), `migration target does not exist: ${entry.to}`);
}

const canonicalPaths = new Set(verifiedPageGraph.pages.map((page) => page.path));
for (const entry of migration.entries) {
  if (entry.from !== entry.to) assert.ok(!canonicalPaths.has(entry.from), `legacy path remains public: ${entry.from}`);
}

