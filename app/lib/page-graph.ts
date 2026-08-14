import { parsePageModel, type PageModel } from "../../schemas/docs-contract";

const rawPages = [
  { id: "auths.page.home/1", path: "/", kind: "landing", title: "Auths documentation", description: "Precise, portable authority for people and agents.", operations: [], scenarios: [] },
  { id: "auths.page.start.rest-effect/1", path: "/guides/protect-rest-effect", kind: "guide", title: "Protect a REST effect", description: "Authorize one exact application effect.", operations: ["auths.operation.create/1", "auths.operation.execute/1"], scenarios: ["auths.scenario.rest-effect/1"] },
  { id: "auths.page.reference.sdk/1", path: "/reference/sdk", kind: "sdk-reference", title: "SDK reference", description: "The five Auths verbs across Rust, TypeScript, and Python.", operations: ["auths.operation.create/1", "auths.operation.delegate/1", "auths.operation.execute/1", "auths.operation.resume/1", "auths.operation.verify/1"], scenarios: [] },
  { id: "auths.page.reference.runtime-api/1", path: "/reference/runtime-api", kind: "runtime-api-reference", title: "Runtime API reference", description: "The HTTPS production runtime contract.", operations: [], scenarios: [] },
  { id: "auths.page.start.delegate-agent/1", path: "/start/delegate-agent", kind: "guide", title: "Delegate to an agent", description: "Pass on narrower authority without widening.", operations: ["auths.operation.delegate/1"], scenarios: ["auths.scenario.delegation/1"] },
  { id: "auths.page.start.verify-receipt/1", path: "/start/verify-receipt", kind: "guide", title: "Verify a receipt", description: "Verify portable evidence and disclose it safely.", operations: ["auths.operation.verify/1"], scenarios: ["auths.scenario.receipt-verification/1"] },
  { id: "auths.page.concepts.five-nouns/1", path: "/concepts", kind: "architecture", title: "Five nouns", description: "Actor, action, authority, outcome, and receipt.", operations: [], scenarios: [] },
  { id: "auths.page.architecture.system-map/1", path: "/architecture", kind: "architecture", title: "System map", description: "The native waist, replaceable adapters, and closed gateways.", operations: [], scenarios: [] },
  { id: "auths.page.operations.runtime/1", path: "/operations", kind: "operations", title: "Production operations", description: "Durable state, custody, observability, and recovery.", operations: [], scenarios: [] },
  { id: "auths.page.architecture.trust-boundaries/1", path: "/architecture/trust-boundaries", kind: "architecture", title: "Trust boundaries", description: "Authorization before provider entry.", operations: [], scenarios: [] },
  { id: "auths.page.integrations.composition/1", path: "/integrations", kind: "integration", title: "Integrations", description: "Compose Auths with identity, policy, cloud, and capability systems.", operations: [], scenarios: [] },
  { id: "auths.page.assurance.evidence/1", path: "/assurance", kind: "assurance", title: "Assurance", description: "Claims linked to bounded evidence and limitations.", operations: [], scenarios: [] },
] as const;

export const pages: readonly PageModel[] = Object.freeze(rawPages.map(parsePageModel));

export function pageById(id: string): PageModel {
  const page = pages.find((candidate) => candidate.id === id);
  if (!page) throw new TypeError(`unknown page identity ${id}`);
  return page;
}

export function searchPages(query: string): readonly PageModel[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return pages;
  return pages.filter((page) => `${page.title}\n${page.description}`.toLocaleLowerCase().includes(normalized));
}
