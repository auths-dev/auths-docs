import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { pageById } from "../../app/lib/page-graph.ts";
import { assuranceClaims, verifiedPageGraph } from "../../app/lib/content-graph.ts";
import { topicLandings } from "../../app/lib/topic-landings.ts";
import { tours } from "../../app/lib/tours.ts";

const root = path.resolve(new URL("../..", import.meta.url).pathname);
const manifest = JSON.parse(await readFile(path.join(root, "public/reference-manifest.json"), "utf8"));
for (const page of manifest.pages) await access(path.join(root, "public", page.markdown.replace(/^\//, "")));
const llms = await readFile(path.join(root, "public/llms.txt"), "utf8");
for (const source of ["/reference/sdk.md", "/reference/runtime-api.md"]) assert.ok(llms.includes(source));
const search = JSON.parse(await readFile(path.join(root, "public/search-index.json"), "utf8"));
assert.equal(search.contractDigest, verifiedPageGraph.contractDigest);
assert.deepEqual(search.pages.map((page) => page.id).sort(), verifiedPageGraph.pages.map((page) => page.id).sort());
const discovery = JSON.parse(await readFile(path.join(root, "public/.well-known/auths-docs.json"), "utf8"));
assert.equal(discovery.contractDigest, verifiedPageGraph.contractDigest);
assert.deepEqual(discovery.claims, assuranceClaims.map((claim) => claim.id));
const full = await readFile(path.join(root, "public/llms-full.txt"), "utf8");
assert.ok(full.length < 50_000);
assert.doesNotMatch(full, /-----BEGIN [A-Z ]*PRIVATE KEY-----|gho_[A-Za-z0-9]/);
for (const landing of topicLandings) {
  const page = pageById(landing.page);
  const markdown = await readFile(path.join(root, "public", `${page.path.slice(1)}.md`), "utf8");
  assert.match(markdown, new RegExp(`^# ${page.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "m"));
}
for (const page of verifiedPageGraph.pages.filter((page) => page.path.startsWith("/get-started/"))) {
  const markdown = await readFile(path.join(root, "public", `${page.path.slice(1)}.md`), "utf8");
  assert.ok(markdown.includes(page.id));
}
for (const tour of tours) {
  const page = pageById(tour.page);
  const markdown = await readFile(path.join(root, "public", `${page.path.slice(1)}.md`), "utf8");
  assert.ok(markdown.includes("Text equivalent:"));
  assert.ok(markdown.includes(page.id));
}
