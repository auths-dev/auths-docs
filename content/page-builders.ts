import { siteNodeById } from "../app/lib/site-tree.ts";

type Dependencies = Readonly<{
  operations?: readonly string[];
  scenarios?: readonly string[];
  endpoints?: readonly string[];
  profiles?: readonly string[];
  claims?: readonly string[];
}>;

const uses = (dependencies: Dependencies = {}) => ({
  operations: dependencies.operations ?? [],
  scenarios: dependencies.scenarios ?? [],
  endpoints: dependencies.endpoints ?? [],
  profiles: dependencies.profiles ?? [],
  claims: dependencies.claims ?? [],
});

const narrative = (id: string, title: string, body: string | readonly string[]) => ({
  id,
  title,
  provenance: "editorial-narrative",
  body: typeof body === "string" ? [body] : body,
});

const scenario = (id: string, scenarioId: string) => ({ id, title: "Run the qualified path", provenance: "tested-scenario", scenario: scenarioId });

const base = (id: string, description: string, depth: string, dependencies: Dependencies, sections: readonly unknown[]) => ({
  id,
  title: siteNodeById(id).title,
  description,
  depth,
  status: "stable",
  owner: "editorial",
  uses: uses(dependencies),
  sections,
});

export const landing = (id: string, description: string, overview: string, depth = "understand") => base(id, description, depth, {}, [
  narrative("overview", "Choose a useful next step", overview),
]);

export const quickstart = (id: string, description: string, scenarioId: string) => base(id, description, "start", { scenarios: [scenarioId] }, [
  { ...scenario("outcome", scenarioId), title: "Run success and fail-closed paths" },
]);

export const guide = (input: Readonly<{
  id: string;
  description: string;
  scenario: string;
  outcome: string;
  prerequisites: string;
  steps: string;
  success: string;
  failure: string;
  next: string;
  depth?: string;
  dependencies?: Dependencies;
}>) => base(input.id, input.description, input.depth ?? "build", {
  ...input.dependencies,
  scenarios: [...(input.dependencies?.scenarios ?? []), input.scenario],
}, [
  narrative("outcome", "Outcome", input.outcome),
  narrative("prerequisites", "Before you begin", input.prerequisites),
  narrative("steps", "Build the bounded path", input.steps),
  scenario("example", input.scenario),
  narrative("success", "Success means", input.success),
  narrative("failure", "Fail closed", input.failure),
  narrative("next", "Continue", input.next),
]);

export const concept = (input: Readonly<{
  id: string;
  description: string;
  model: string;
  invariants: string;
  failures: string;
  next: string;
  depth?: string;
  dependencies?: Dependencies;
}>) => base(input.id, input.description, input.depth ?? "understand", input.dependencies ?? {}, [
  narrative("model", "Model", input.model),
  narrative("invariants", "What remains true", input.invariants),
  narrative("failures", "Where it fails closed", input.failures),
  narrative("next", "Continue", input.next),
]);

export const integration = (input: Readonly<{
  id: string;
  description: string;
  scenario: string;
  ownership: string;
  dataFlow: string;
  secrets: string;
  state: string;
  failures: string;
  limitations: string;
  dependencies?: Dependencies;
}>) => base(input.id, input.description, "build", {
  ...input.dependencies,
  scenarios: [...(input.dependencies?.scenarios ?? []), input.scenario],
}, [
  narrative("ownership", "Ownership boundary", input.ownership),
  narrative("data-flow", "Data flow", input.dataFlow),
  narrative("secrets", "Secrets", input.secrets),
  narrative("state", "State", input.state),
  narrative("failures", "Failure ownership", input.failures),
  scenario("example", input.scenario),
  narrative("limitations", "Limitations", input.limitations),
]);

export const runbook = (input: Readonly<{
  id: string;
  description: string;
  scenario: string;
  owner: string;
  preconditions: string;
  commands: string;
  observations: string;
  stop: string;
  recovery: string;
  reconciliation: string;
  retention: string;
  escalation: string;
}>) => base(input.id, input.description, "operate", { scenarios: [input.scenario] }, [
  narrative("owner", "Owner and severity", input.owner),
  narrative("preconditions", "Preconditions", input.preconditions),
  narrative("commands", "Tested commands", input.commands),
  scenario("example", input.scenario),
  narrative("observations", "Expected observations", input.observations),
  narrative("stop", "Stop conditions", input.stop),
  narrative("recovery", "Rollback or resume", input.recovery),
  narrative("reconciliation", "Reconciliation", input.reconciliation),
  narrative("retention", "Evidence retention", input.retention),
  narrative("escalation", "Escalation", input.escalation),
]);

export const referencePage = (input: Readonly<{
  id: string;
  description: string;
  factKind: "operation" | "endpoint";
  fact: string;
  orientation: string;
  usage: string;
  source: string;
}>) => base(input.id, input.description, "inspect", {
  operations: input.factKind === "operation" ? [input.fact] : [],
  endpoints: input.factKind === "endpoint" ? [input.fact] : [],
}, [
  narrative("orientation", "Orientation", input.orientation),
  { id: "contract", title: "Generated contract anchor", provenance: "generated-fact", factKind: input.factKind, fact: input.fact },
  narrative("usage", "Use this surface", input.usage),
  narrative("source", "Source at release", input.source),
]);

export const assurancePage = (input: Readonly<{
  id: string;
  description: string;
  claim: string;
  model: string;
  invariants: string;
  failures: string;
  next: string;
}>) => base(input.id, input.description, "verify", { claims: [input.claim] }, [
  narrative("model", "What the claim says", input.model),
  { id: "evidence", title: "Release evidence", provenance: "generated-fact", factKind: "claim", fact: input.claim },
  narrative("invariants", "What remains true", input.invariants),
  narrative("failures", "What would weaken or withdraw it", input.failures),
  narrative("next", "Continue", input.next),
]);
