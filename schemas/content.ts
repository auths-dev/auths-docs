import { pageKinds, type PageKind } from "./docs-contract.ts";

export const pageDepths = ["understand", "start", "build", "operate", "inspect", "verify"] as const;
export type PageDepth = (typeof pageDepths)[number];

export const pageStatuses = ["draft", "preview", "stable"] as const;
export type PageStatus = (typeof pageStatuses)[number];

export const provenanceKinds = ["editorial-narrative", "generated-fact", "tested-scenario"] as const;
export type ProvenanceKind = (typeof provenanceKinds)[number];

export type SemanticDependencies = Readonly<{
  operations: readonly string[];
  scenarios: readonly string[];
  endpoints: readonly string[];
  profiles: readonly string[];
  claims: readonly string[];
}>;

export type NarrativeSection = Readonly<{
  id: string;
  title: string;
  provenance: "editorial-narrative";
  body: readonly string[];
}>;

export type GeneratedFactSection = Readonly<{
  id: string;
  title: string;
  provenance: "generated-fact";
  factKind: "operation" | "endpoint" | "profile" | "claim";
  fact: string;
}>;

export type TestedScenarioSection = Readonly<{
  id: string;
  title: string;
  provenance: "tested-scenario";
  scenario: string;
  step?: string;
}>;

export type ContentSection = NarrativeSection | GeneratedFactSection | TestedScenarioSection;

export type AuthoredPageSource = Readonly<{
  id: string;
  path: `/${string}`;
  kind: PageKind;
  title: string;
  description: string;
  depth: PageDepth;
  status: PageStatus;
  owner: "editorial" | "generated";
  uses: SemanticDependencies;
  sections: readonly ContentSection[];
}>;

const identity = /^[a-z0-9.-]+\/[1-9][0-9]*$/;
const sectionIdentity = /^[a-z0-9][a-z0-9-]*$/;

function record(input: unknown, label: string): Record<string, unknown> {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    throw new TypeError(`${label} must be an object`);
  }
  return input as Record<string, unknown>;
}

function exactKeys(value: Record<string, unknown>, expected: readonly string[], label: string): void {
  if (Object.keys(value).sort().join("\0") !== [...expected].sort().join("\0")) {
    throw new TypeError(`${label} has unknown or missing fields`);
  }
}

function boundedText(input: unknown, label: string, maximum: number): string {
  if (typeof input !== "string" || input.length === 0 || input.length > maximum) {
    throw new TypeError(`${label} is invalid`);
  }
  return input;
}

function identities(input: unknown, label: string): readonly string[] {
  if (!Array.isArray(input) || !input.every((item) => typeof item === "string" && identity.test(item))) {
    throw new TypeError(`${label} is invalid`);
  }
  if (new Set(input).size !== input.length) throw new TypeError(`${label} contains duplicates`);
  return Object.freeze([...input]);
}

function parseDependencies(input: unknown): SemanticDependencies {
  const value = record(input, "page dependencies");
  exactKeys(value, ["claims", "endpoints", "operations", "profiles", "scenarios"], "page dependencies");
  return Object.freeze({
    operations: identities(value.operations, "operation dependencies"),
    scenarios: identities(value.scenarios, "scenario dependencies"),
    endpoints: identities(value.endpoints, "endpoint dependencies"),
    profiles: identities(value.profiles, "profile dependencies"),
    claims: identities(value.claims, "claim dependencies"),
  });
}

function parseSection(input: unknown): ContentSection {
  const value = record(input, "content section");
  const provenance = value.provenance;
  if (!provenanceKinds.includes(provenance as ProvenanceKind)) throw new TypeError("section provenance is invalid");
  const base = {
    id: boundedText(value.id, "section identity", 80),
    title: boundedText(value.title, "section title", 160),
  };
  if (!sectionIdentity.test(base.id)) throw new TypeError("section identity is invalid");
  if (provenance === "editorial-narrative") {
    exactKeys(value, ["body", "id", "provenance", "title"], "editorial section");
    if (!Array.isArray(value.body) || value.body.length === 0 || value.body.length > 12) throw new TypeError("editorial body is invalid");
    return Object.freeze({ ...base, provenance, body: Object.freeze(value.body.map((item) => boundedText(item, "editorial paragraph", 1_600))) });
  }
  if (provenance === "generated-fact") {
    exactKeys(value, ["fact", "factKind", "id", "provenance", "title"], "generated fact section");
    if (!["operation", "endpoint", "profile", "claim"].includes(String(value.factKind))) throw new TypeError("fact kind is invalid");
    if (typeof value.fact !== "string" || !identity.test(value.fact)) throw new TypeError("fact identity is invalid");
    return Object.freeze({ ...base, provenance, factKind: value.factKind as GeneratedFactSection["factKind"], fact: value.fact });
  }
  const expected = value.step === undefined
    ? ["id", "provenance", "scenario", "title"]
    : ["id", "provenance", "scenario", "step", "title"];
  exactKeys(value, expected, "tested scenario section");
  if (typeof value.scenario !== "string" || !identity.test(value.scenario)) throw new TypeError("scenario identity is invalid");
  return Object.freeze({
    ...base,
    provenance: "tested-scenario",
    scenario: value.scenario,
    ...(value.step === undefined ? {} : { step: boundedText(value.step, "scenario step", 80) }),
  });
}

export function parseAuthoredPageSource(input: unknown): AuthoredPageSource {
  const value = record(input, "authored page");
  exactKeys(value, ["depth", "description", "id", "kind", "owner", "path", "sections", "status", "title", "uses"], "authored page");
  if (typeof value.id !== "string" || !identity.test(value.id)) throw new TypeError("page identity is invalid");
  if (typeof value.path !== "string" || !value.path.startsWith("/") || (value.path.length > 1 && value.path.endsWith("/"))) throw new TypeError("page path is invalid");
  if (!pageKinds.includes(value.kind as PageKind)) throw new TypeError("page kind is invalid");
  if (!pageDepths.includes(value.depth as PageDepth)) throw new TypeError("page depth is invalid");
  if (!pageStatuses.includes(value.status as PageStatus)) throw new TypeError("page status is invalid");
  if (value.owner !== "editorial" && value.owner !== "generated") throw new TypeError("page owner is invalid");
  if (!Array.isArray(value.sections) || value.sections.length === 0 || value.sections.length > 40) throw new TypeError("page sections are invalid");
  const sections = value.sections.map(parseSection);
  if (new Set(sections.map((section) => section.id)).size !== sections.length) throw new TypeError("page section identity is duplicated");
  return Object.freeze({
    id: value.id,
    path: value.path as `/${string}`,
    kind: value.kind as PageKind,
    title: boundedText(value.title, "page title", 160),
    description: boundedText(value.description, "page description", 320),
    depth: value.depth as PageDepth,
    status: value.status as PageStatus,
    owner: value.owner,
    uses: parseDependencies(value.uses),
    sections: Object.freeze(sections),
  });
}
