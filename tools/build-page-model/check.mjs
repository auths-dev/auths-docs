import assert from "node:assert/strict";
import { affectedPages, verifiedPageGraph } from "../../app/lib/content-graph.ts";

assert.ok(verifiedPageGraph.pages.length >= 12);
assert.equal(new Set(verifiedPageGraph.pages.map((page) => page.id)).size, verifiedPageGraph.pages.length);
assert.equal(new Set(verifiedPageGraph.pages.map((page) => page.path)).size, verifiedPageGraph.pages.length);
for (const id of ["auths.page.home/1", "auths.page.quickstart.local-rest-effect/1", "auths.page.reference.sdk/1"]) {
  assert.ok(verifiedPageGraph.pages.some((page) => page.id === id));
}
const delegationPages = affectedPages(["auths.operation.delegate/1"]).map((page) => page.id);
for (const expected of ["auths.page.agents/1", "auths.page.authority/1", "auths.page.reference.sdk/1", "auths.page.agents.delegate-one-tool/1"]) {
  assert.ok(delegationPages.includes(expected));
}
