import assert from "node:assert/strict";
import { assertPageContract } from "../../schemas/page-contract.ts";

const dependencies = { operations: [], scenarios: ["auths.scenario.rest-effect/1"], endpoints: [], profiles: [], claims: [] };
const narrative = (id) => ({ id, title: id, provenance: "editorial-narrative", body: [id] });
const scenario = { id: "example", title: "Example", provenance: "tested-scenario", scenario: "auths.scenario.rest-effect/1" };
const guide = {
  id: "auths.page.contract-fixture/1",
  path: "/fixture",
  pageType: "guide",
  section: "get-started",
  parent: "auths.page.start/1",
  navGroup: "Fixture",
  order: 0,
  title: "Fixture",
  description: "Fixture",
  depth: "start",
  status: "stable",
  owner: "editorial",
  uses: dependencies,
  sections: ["outcome", "prerequisites", "steps", "success", "failure", "next"].map(narrative).concat(scenario),
};

assert.doesNotThrow(() => assertPageContract(guide));
assert.throws(() => assertPageContract({ ...guide, sections: guide.sections.filter((section) => section.id !== "failure") }), /missing required guide section failure/);
assert.throws(() => assertPageContract({ ...guide, sections: guide.sections.filter((section) => section.provenance !== "tested-scenario") }), /contains no qualified scenario/);

