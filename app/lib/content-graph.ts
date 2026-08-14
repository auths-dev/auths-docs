import rawPages from "../../content/pages.json" with { type: "json" };
import rawDeveloperPages from "../../content/developer-pages.json" with { type: "json" };
import rawAgentIntegrationPages from "../../content/agent-integration-pages.json" with { type: "json" };
import rawAdoptionPages from "../../content/adoption-pages.json" with { type: "json" };
import rawOperationsPages from "../../content/operations-pages.json" with { type: "json" };
import { getStartedPages } from "../../content/get-started-pages.ts";
import { identityTrustPages } from "../../content/identity-trust-pages.ts";
import { authorityPages } from "../../content/authority-pages.ts";
import { agentPages } from "../../content/agent-pages.ts";
import { operationsPages } from "../../content/operations-pages.ts";
import { developerPages } from "../../content/developer-pages.ts";
import { referenceAssurancePages } from "../../content/reference-assurance-pages.ts";
import rawContract from "../../contracts/product-contract.fixture.json" with { type: "json" };
import { parseAuthoredPageContent, type AuthoredPageSource } from "../../schemas/content.ts";
import { assertPageContract } from "../../schemas/page-contract.ts";
import { siteNodeById, siteTree } from "./site-tree.ts";

type ProductContract = Readonly<{
  schema: string;
  digest: string;
  operations: readonly Readonly<{ id: string }>[];
  scenarios: readonly Readonly<{ id: string }>[];
  claims: readonly AssuranceClaim[];
  runtimeFacts: Readonly<{ endpoints: readonly Readonly<{ id: string; outcomes?: readonly string[] }>[] }>;
}>;

export type AssuranceClaim = Readonly<{
  id: string;
  statement: string;
  status: "passing" | "degraded" | "superseded" | "withdrawn";
  evidence: string;
  evidenceSha256: string;
  scope: string;
  limitation: string;
  reproduction: readonly string[];
}>;

export type VerifiedPageGraph = Readonly<{
  contractDigest: string;
  pages: readonly AuthoredPageSource[];
}>;

function identitySet(values: readonly Readonly<{ id: string }>[]): ReadonlySet<string> {
  return new Set(values.map((value) => value.id));
}

export function buildVerifiedPageGraph(pagesInput: unknown, contractInput: unknown): VerifiedPageGraph {
  if (!Array.isArray(pagesInput)) throw new TypeError("page graph input must be an array");
  const contract = contractInput as ProductContract;
  if (contract?.schema !== "auths.docs.contract/1" || !/^[a-f0-9]{64}$/.test(contract.digest)) {
    throw new TypeError("product contract is invalid");
  }
  const pages = pagesInput.map((input) => {
    const content = parseAuthoredPageContent(input);
    const route = siteNodeById(content.id);
    return Object.freeze({
      ...content,
      path: route.path,
      pageType: route.pageType,
      section: route.section,
      parent: route.parent,
      navGroup: route.navGroup,
      order: route.order,
    });
  });
  const pageIds = new Set<string>();
  const paths = new Set<string>();
  const operations = identitySet(contract.operations);
  const scenarios = identitySet(contract.scenarios);
  const endpoints = identitySet(contract.runtimeFacts.endpoints);
  const claims = identitySet(contract.claims);
  for (const page of pages) {
    if (pageIds.has(page.id)) throw new TypeError(`duplicate page identity ${page.id}`);
    if (paths.has(page.path)) throw new TypeError(`duplicate page path ${page.path}`);
    pageIds.add(page.id);
    paths.add(page.path);
    for (const id of page.uses.operations) if (!operations.has(id)) throw new TypeError(`${page.id} references unknown operation ${id}`);
    for (const id of page.uses.scenarios) if (!scenarios.has(id)) throw new TypeError(`${page.id} references unknown scenario ${id}`);
    for (const id of page.uses.endpoints) if (!endpoints.has(id)) throw new TypeError(`${page.id} references unknown endpoint ${id}`);
    if (page.uses.profiles.length > 0) throw new TypeError(`${page.id} references profiles absent from this fixture bundle`);
    for (const id of page.uses.claims) if (!claims.has(id)) throw new TypeError(`${page.id} references unknown claim ${id}`);
    for (const section of page.sections) {
      if (section.provenance === "tested-scenario" && !page.uses.scenarios.includes(section.scenario)) {
        throw new TypeError(`${page.id} does not declare scenario ${section.scenario}`);
      }
      if (section.provenance === "generated-fact") {
        const declared = section.factKind === "operation"
          ? page.uses.operations
          : section.factKind === "endpoint"
            ? page.uses.endpoints
            : section.factKind === "profile"
              ? page.uses.profiles
              : page.uses.claims;
        if (!declared.includes(section.fact)) throw new TypeError(`${page.id} does not declare fact ${section.fact}`);
      }
    }
    assertPageContract(page);
  }
  const published = new Set(pages.map((page) => page.id));
  for (const page of pages) {
    if (page.parent !== null && !published.has(page.parent) && siteTree.every((candidate) => candidate.id !== page.parent)) {
      throw new TypeError(`${page.id} has missing parent ${page.parent}`);
    }
  }
  return Object.freeze({ contractDigest: contract.digest, pages: Object.freeze(pages) });
}

function replacePages(base: readonly unknown[], replacements: readonly unknown[]): readonly unknown[] {
  const replacementIds = new Set(replacements.map((input) => (input as { id: string }).id));
  return [...base.filter((input) => !replacementIds.has((input as { id: string }).id)), ...replacements];
}

const legacyPageInputs: readonly unknown[] = [...rawPages, ...rawDeveloperPages, ...rawAgentIntegrationPages, ...rawAdoptionPages, ...rawOperationsPages];
export const authoredPageInputs: readonly unknown[] = Object.freeze(
  replacePages(replacePages(replacePages(replacePages(replacePages(replacePages(replacePages(legacyPageInputs, getStartedPages), identityTrustPages), authorityPages), agentPages), operationsPages), developerPages), referenceAssurancePages),
);
export const verifiedPageGraph = buildVerifiedPageGraph(authoredPageInputs, rawContract);

export function contentPageByPath(path: string): AuthoredPageSource {
  const normalized = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  const page = verifiedPageGraph.pages.find((candidate) => candidate.path === normalized);
  if (!page) throw new TypeError(`unknown content path ${normalized}`);
  return page;
}

export function contentPageById(id: string): AuthoredPageSource {
  const page = verifiedPageGraph.pages.find((candidate) => candidate.id === id);
  if (!page) throw new TypeError(`unknown content page ${id}`);
  return page;
}

export function affectedPages(semanticIdentities: readonly string[]): readonly AuthoredPageSource[] {
  const changed = new Set(semanticIdentities);
  return verifiedPageGraph.pages.filter((page) => [
    ...page.uses.operations,
    ...page.uses.scenarios,
    ...page.uses.endpoints,
    ...page.uses.profiles,
    ...page.uses.claims,
  ].some((identity) => changed.has(identity)));
}

export const runtimeOutcomes: readonly string[] = Object.freeze([...new Set(
  (rawContract.runtimeFacts.endpoints as readonly Readonly<{ outcomes?: readonly string[] }>[]).flatMap((endpoint) => endpoint.outcomes ?? []),
)].sort());

export const contractScenarioIds: ReadonlySet<string> = identitySet(rawContract.scenarios);
export const assuranceClaims: readonly AssuranceClaim[] = Object.freeze(rawContract.claims.map((claim) => Object.freeze(claim as AssuranceClaim)));
