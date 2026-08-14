import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { authoredPageInputs, buildVerifiedPageGraph } from "../../app/lib/content-graph.ts";
import { primaryNavigation, utilityNavigation } from "../../app/lib/navigation.ts";
import { topicLandings } from "../../app/lib/topic-landings.ts";
import { tours } from "../../app/lib/tours.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const pages = structuredClone(authoredPageInputs);
const contract = JSON.parse(await readFile(path.join(root, "contracts/product-contract.fixture.json"), "utf8"));
const graph = buildVerifiedPageGraph(pages, contract);
assert.equal(graph.pages.length, pages.length);
assert.equal(new Set(graph.pages.flatMap((page) => page.sections.map((section) => section.provenance))).size, 3);
assert.equal(primaryNavigation.length, 6);
assert.equal(utilityNavigation.length, 1);
const landingPageIds = new Set(graph.pages.filter((page) => page.pageType === "landing" && page.path !== "/" && graph.pages.some((candidate) => candidate.parent === page.id)).map((page) => page.id));
assert.equal(topicLandings.length, landingPageIds.size);
assert.equal(new Set(topicLandings.map((landing) => landing.page)).size, topicLandings.length);
for (const landing of topicLandings) assert.ok(landingPageIds.has(landing.page), `${landing.page} is not a canonical landing page`);
assert.equal(tours.length, 6);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(target));
    else files.push(target);
  }
  return files;
}

for (const file of (await walk(path.join(root, "app"))).filter((candidate) => candidate.endsWith(".mdx"))) {
  const source = await readFile(file, "utf8");
  assert.doesNotMatch(source, /```(?:bash|sh|shell|rust|typescript|ts|python|py|javascript|js)\b/, `${file} contains an executable code fence`);
}

const duplicate = structuredClone(pages);
duplicate.push({ ...duplicate[0] });
assert.throws(() => buildVerifiedPageGraph(duplicate, contract), /duplicate page identity/);

const unknown = structuredClone(pages);
unknown[0].uses.operations.push("auths.operation.unknown/1");
assert.throws(() => buildVerifiedPageGraph(unknown, contract), /unknown operation/);
