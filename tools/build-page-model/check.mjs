import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../../app/lib/page-graph.ts", import.meta.url), "utf8");
for (const id of ["auths.page.home/1", "auths.page.start.rest-effect/1", "auths.page.reference.sdk/1"]) {
  assert.match(source, new RegExp(id.replaceAll(".", "\\.")));
}
