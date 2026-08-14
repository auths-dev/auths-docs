export const siteSections = [
  "home",
  "get-started",
  "identity-trust",
  "authority",
  "agents",
  "operations",
  "developers",
  "reference",
  "assurance",
] as const;

export type SiteSection = (typeof siteSections)[number];

export const pageTypes = ["landing", "concept", "guide", "quickstart", "integration", "reference", "runbook"] as const;
export type PageType = (typeof pageTypes)[number];

type TreeInput = Readonly<{
  id: string;
  path: `/${string}` | "/";
  title: string;
  type: PageType;
  group: string;
  children?: readonly TreeInput[];
}>;

export type SiteTreeNode = Readonly<{
  id: string;
  path: `/${string}` | "/";
  title: string;
  pageType: PageType;
  section: SiteSection;
  parent: string | null;
  navGroup: string;
  order: number;
}>;

const node = (
  id: string,
  path: `/${string}` | "/",
  title: string,
  type: PageType,
  group: string,
  children: readonly TreeInput[] = [],
): TreeInput => ({ id, path, title, type, group, children });

const trees: Readonly<Record<SiteSection, TreeInput>> = {
  home: node("auths.page.home/1", "/", "Auths documentation", "landing", "Home"),
  "get-started": node("auths.page.start/1", "/get-started", "Get started", "landing", "Get started", [
    node("auths.page.start.prerequisites/1", "/get-started/prerequisites", "Prerequisites", "guide", "Choose a path"),
    node("auths.page.start.choose/1", "/get-started/choose", "Choose your path", "guide", "Choose a path"),
    node("auths.page.get-started.quickstarts/1", "/get-started/quickstarts", "Quickstarts", "landing", "Quickstarts", [
      node("auths.page.quickstart.local-rest-effect/1", "/get-started/quickstarts/local-rest-effect", "Local REST effect", "quickstart", "Quickstarts"),
      node("auths.page.quickstart.runtime-effect/1", "/get-started/quickstarts/runtime-effect", "Runtime effect", "quickstart", "Quickstarts"),
      node("auths.page.quickstart.agent-delegation/1", "/get-started/quickstarts/agent-delegation", "Agent delegation", "quickstart", "Quickstarts"),
      node("auths.page.quickstart.approved-plan/1", "/get-started/quickstarts/approved-plan", "Approved plan", "quickstart", "Quickstarts"),
      node("auths.page.quickstart.offline-verification/1", "/get-started/quickstarts/offline-verification", "Offline verification", "quickstart", "Quickstarts"),
      node("auths.page.quickstart.recovery/1", "/get-started/quickstarts/recovery", "Recovery", "quickstart", "Quickstarts"),
      node("auths.page.quickstart.identity-swap/1", "/get-started/quickstarts/identity-swap", "Identity swap", "quickstart", "Quickstarts"),
    ]),
    node("auths.page.get-started.paths/1", "/get-started/paths", "Outcome paths", "landing", "Choose a path", [
      node("auths.page.start.local/1", "/get-started/paths/application", "Protect an application effect", "guide", "Outcome paths"),
      node("auths.page.start.agent/1", "/get-started/paths/agent", "Delegate to an agent", "guide", "Outcome paths"),
      node("auths.page.start.runtime/1", "/get-started/paths/runtime", "Deploy the runtime", "guide", "Outcome paths"),
      node("auths.page.start.verify/1", "/get-started/paths/verification", "Verify without executing", "guide", "Outcome paths"),
      node("auths.page.start.cross-company/1", "/get-started/paths/cross-company", "Cross-company authority", "guide", "Outcome paths"),
    ]),
    node("auths.page.start.evaluate/1", "/get-started/evaluate", "Evaluate Auths", "guide", "Next steps"),
    node("auths.page.start.adopt/1", "/get-started/adoption", "Adopt incrementally", "landing", "Adopt incrementally", [
      node("auths.page.adopt.plan/1", "/get-started/adoption/plan", "Plan adoption", "guide", "Adopt incrementally"),
      node("auths.page.adopt.signed-requests/1", "/get-started/adoption/signed-requests", "Signed requests", "integration", "Adopt incrementally"),
      node("auths.page.adopt.oauth-oidc/1", "/get-started/adoption/oauth-oidc", "OAuth and OIDC", "integration", "Adopt incrementally"),
      node("auths.page.adopt.api-keys/1", "/get-started/adoption/api-keys", "API keys", "integration", "Adopt incrementally"),
      node("auths.page.adopt.cloud-iam/1", "/get-started/adoption/cloud-iam", "Cloud IAM", "integration", "Adopt incrementally"),
      node("auths.page.adopt.policy-engines/1", "/get-started/adoption/policy-engines", "Policy engines", "integration", "Adopt incrementally"),
      node("auths.page.adopt.capabilities/1", "/get-started/adoption/capabilities", "Capability systems", "integration", "Adopt incrementally"),
      node("auths.page.adopt.approvals/1", "/get-started/adoption/approvals", "Approval systems", "integration", "Adopt incrementally"),
      node("auths.page.adopt.shadow-mode/1", "/get-started/adoption/shadow-mode", "Shadow mode", "guide", "Adopt incrementally"),
      node("auths.page.adopt.cutover/1", "/get-started/adoption/cutover", "Cut over one effect", "guide", "Adopt incrementally"),
    ]),
  ]),
  "identity-trust": node("auths.page.identity-trust/1", "/identity-trust", "Identity & trust", "landing", "Identity & trust", [
    node("auths.page.identity-trust.tour/1", "/identity-trust/how-it-works", "How identity and trust fit", "concept", "Understand"),
    node("auths.page.identity-trust.sources/1", "/identity-trust/identity-sources", "Identity sources", "landing", "Identity sources", [
      node("auths.page.identity-trust.sources.raw-keys/1", "/identity-trust/identity-sources/raw-public-keys", "Raw public keys", "guide", "Identity sources"),
      node("auths.page.identity-trust.sources.oauth-oidc/1", "/identity-trust/identity-sources/oauth-oidc", "OAuth and OIDC", "integration", "Identity sources"),
      node("auths.page.identity-trust.sources.spiffe/1", "/identity-trust/identity-sources/spiffe", "SPIFFE", "integration", "Identity sources"),
      node("auths.page.identity-trust.sources.resolvers/1", "/identity-trust/identity-sources/application-resolvers", "Application resolvers", "integration", "Identity sources"),
    ]),
    node("auths.page.identity-trust.suites/1", "/identity-trust/cryptographic-suites", "Cryptographic suites", "landing", "Cryptography", [
      node("auths.page.identity-trust.suites.ed25519/1", "/identity-trust/cryptographic-suites/ed25519", "Ed25519", "guide", "Cryptography"),
      node("auths.page.identity-trust.suites.p256/1", "/identity-trust/cryptographic-suites/p256", "P-256", "guide", "Cryptography"),
      node("auths.page.identity-trust.suites.custom/1", "/identity-trust/cryptographic-suites/custom-and-post-quantum", "Custom and post-quantum suites", "guide", "Cryptography"),
    ]),
    node("auths.page.identity-trust.policy/1", "/identity-trust/trust-policy", "Trust policy", "concept", "Operate trust"),
    node("auths.page.identity-trust.exchange/1", "/identity-trust/exchange-public-identity", "Exchange public identity", "guide", "Operate trust"),
    node("auths.page.identity-trust.rotation/1", "/identity-trust/key-and-root-rotation", "Key and root rotation", "guide", "Operate trust"),
    node("auths.page.identity-trust.context/1", "/identity-trust/verification-context", "Verification context", "concept", "Operate trust"),
    node("auths.page.identity-trust.testing/1", "/identity-trust/testing", "Test identity and trust", "guide", "Test"),
  ]),
  authority: node("auths.page.authority/1", "/authority", "Authority", "landing", "Authority", [
    node("auths.page.concepts.tour/1", "/authority/model", "Authority model", "concept", "Model"),
    node("auths.page.authority.create/1", "/authority/create", "Create", "guide", "Author and narrow"),
    node("auths.page.authority.constraints/1", "/authority/constraints", "Constraints", "concept", "Author and narrow"),
    node("auths.page.authority.delegate/1", "/authority/delegate", "Delegate", "guide", "Author and narrow", [
      node("auths.page.authority.delegate.depth/1", "/authority/delegate/depth-and-chain", "Depth and chain", "concept", "Author and narrow"),
      node("auths.page.authority.delegate.widening/1", "/authority/delegate/widening-failures", "Widening failures", "guide", "Author and narrow"),
    ]),
    node("auths.page.authority.lifecycle/1", "/authority/lifecycle", "Lifecycle", "landing", "Lifecycle", [
      node("auths.page.authority.lifecycle.validity/1", "/authority/lifecycle/validity-and-expiry", "Validity and expiry", "concept", "Lifecycle"),
      node("auths.page.authority.lifecycle.revocation/1", "/authority/lifecycle/revocation-and-status", "Revocation and status", "concept", "Lifecycle"),
      node("auths.page.authority.lifecycle.replay/1", "/authority/lifecycle/uses-and-replay", "Uses and replay", "concept", "Lifecycle"),
      node("auths.page.authority.lifecycle.budgets/1", "/authority/lifecycle/budgets", "Budgets", "concept", "Lifecycle"),
    ]),
    node("auths.page.authority.plans/1", "/authority/plans", "Plans", "landing", "Lifecycle", [
      node("auths.page.authority.approval-plans/1", "/authority/plans/approvals", "Transaction-bound approvals", "guide", "Lifecycle"),
    ]),
    node("auths.page.architecture.trust-boundaries/1", "/authority/execute", "Execute", "guide", "Execute and recover"),
    node("auths.page.authority.resume/1", "/authority/resume", "Resume", "guide", "Execute and recover"),
    node("auths.page.authority.verify/1", "/authority/verify", "Verify", "guide", "Verify and inspect"),
    node("auths.page.authority.receipts/1", "/authority/receipts", "Receipts", "landing", "Verify and inspect", [
      node("auths.page.authority.receipts-disclosure/1", "/authority/receipts/disclosure", "Bounded disclosure", "guide", "Verify and inspect"),
    ]),
    node("auths.page.authority.profiles/1", "/authority/profiles", "Profiles", "concept", "Profiles"),
  ]),
  agents: node("auths.page.agents/1", "/agents", "Agents", "landing", "Agents", [
    node("auths.page.agents.how-it-works/1", "/agents/how-auths-works", "How Auths works for agents", "concept", "Start"),
    node("auths.page.agents.delegate-one-tool/1", "/agents/quickstart", "Delegate one tool", "quickstart", "Start"),
    node("auths.page.agents.delegation/1", "/agents/delegation", "Agent delegation", "guide", "Delegate"),
    node("auths.page.agents.approved-plan/1", "/agents/approved-plans", "Approved plans", "guide", "Delegate"),
    node("auths.page.agents.multi-agent/1", "/agents/multi-agent", "Multi-agent handoffs", "guide", "Delegate"),
    node("auths.page.agents.mcp/1", "/agents/mcp", "MCP", "landing", "MCP", [
      node("auths.page.agents.mcp-client/1", "/agents/mcp/client", "MCP client", "guide", "MCP"),
      node("auths.page.agents.protect-mcp-server/1", "/agents/mcp/protect-server", "Protect an MCP server", "guide", "MCP"),
      node("auths.page.agents.mcp.profiles/1", "/agents/mcp/tool-profiles", "Tool profiles", "guide", "MCP"),
      node("auths.page.agents.mcp.transport/1", "/agents/mcp/transport-boundary", "Transport boundary", "concept", "MCP"),
    ]),
    node("auths.page.agents.identity/1", "/agents/identity", "Agent identity", "integration", "Compose"),
    node("auths.page.agents.skills/1", "/agents/skills-and-plugins", "Skills and plugins", "integration", "Compose"),
    node("auths.page.agents.production/1", "/agents/production-patterns", "Production patterns", "guide", "Operate and test"),
    node("auths.page.agents.testing/1", "/agents/testing", "Test agent authority", "guide", "Operate and test"),
  ]),
  operations: node("auths.page.operations.runtime/1", "/operations", "Production operations", "landing", "Operations", [
    node("auths.page.operations.evaluate/1", "/operations/evaluate-locally", "Evaluate locally", "guide", "Deploy"),
    node("auths.page.operations.deploy/1", "/operations/deploy-runtime", "Deploy the runtime", "guide", "Deploy"),
    node("auths.page.operations.configure/1", "/operations/configure", "Configure", "landing", "Configure", [
      node("auths.page.operations.state/1", "/operations/configure/durable-state", "Durable state", "guide", "Configure"),
      node("auths.page.operations.custody/1", "/operations/configure/custody", "Custody", "guide", "Configure"),
      node("auths.page.operations.trust/1", "/operations/configure/trust-and-profiles", "Trust and profiles", "guide", "Configure"),
      node("auths.page.operations.gateways/1", "/operations/configure/provider-gateways", "Provider gateways", "guide", "Configure"),
    ]),
    node("auths.page.operations.observability/1", "/operations/observability", "Observability", "guide", "Observe"),
    node("auths.page.operations.execution-lifecycle/1", "/operations/execution-lifecycle", "Execution lifecycle", "concept", "Recover"),
    node("auths.page.operations.recovery/1", "/operations/recovery-and-reconciliation", "Recovery and reconciliation", "guide", "Recover"),
    node("auths.page.operations.backup/1", "/operations/backup-and-restore", "Backup and restore", "guide", "Maintain"),
    node("auths.page.operations.upgrade/1", "/operations/upgrade-and-rollback", "Upgrade and rollback", "guide", "Maintain"),
    node("auths.page.operations.receipts/1", "/operations/receipt-retention", "Receipt retention", "guide", "Maintain"),
    node("auths.page.operations.security/1", "/operations/security-checklist", "Security checklist", "guide", "Maintain"),
    node("auths.page.operations.incidents/1", "/operations/incidents", "Incident response", "landing", "Incident response", [
      node("auths.page.operations.incidents.state-loss/1", "/operations/incidents/state-loss", "State loss", "runbook", "Incident response"),
      node("auths.page.operations.incidents.signer-outage/1", "/operations/incidents/signer-outage", "Signer outage", "runbook", "Incident response"),
      node("auths.page.operations.incidents.trust-root/1", "/operations/incidents/trust-root-error", "Trust-root error", "runbook", "Incident response"),
      node("auths.page.operations.incidents.provider-unknown/1", "/operations/incidents/provider-unknown", "Provider unknown", "runbook", "Incident response"),
      node("auths.page.operations.incidents.disclosure/1", "/operations/incidents/receipt-disclosure", "Receipt disclosure", "runbook", "Incident response"),
      node("auths.page.operations.incidents.credential/1", "/operations/incidents/compromised-credential", "Compromised credential", "runbook", "Incident response"),
    ]),
  ]),
  developers: node("auths.page.developers/1", "/developers", "Developers", "landing", "Developers", [
    node("auths.page.developers.quickstarts/1", "/developers/quickstarts", "Quickstarts", "landing", "Start building"),
    node("auths.page.developers.sdks/1", "/developers/sdks", "SDKs", "landing", "SDKs", [
      node("auths.page.developers.sdks.rust/1", "/developers/sdks/rust", "Rust", "guide", "SDKs"),
      node("auths.page.developers.sdks.typescript/1", "/developers/sdks/typescript", "TypeScript", "guide", "SDKs"),
      node("auths.page.developers.sdks.python/1", "/developers/sdks/python", "Python", "guide", "SDKs"),
      node("auths.page.developers.sdks.parity/1", "/developers/sdks/parity", "SDK parity", "reference", "SDKs"),
    ]),
    node("auths.page.developers.runtime-api/1", "/developers/runtime-api", "Runtime API", "guide", "Runtime and CLI"),
    node("auths.page.developers.cli/1", "/developers/cli", "CLI", "guide", "Runtime and CLI"),
    node("auths.page.developers.testing/1", "/developers/testing", "Testing", "guide", "Test and debug"),
    node("auths.page.developers.errors/1", "/developers/errors", "Outcomes and errors", "reference", "Test and debug"),
    node("auths.page.developers.versioning/1", "/developers/versioning", "Versioning", "reference", "Releases"),
    node("auths.page.integrations.composition/1", "/developers/integrations", "Integrations", "landing", "Integrate and extend", [
      node("auths.page.integrations.identity-trust/1", "/developers/integrations/identity-and-trust", "Identity and trust", "integration", "Integrate and extend"),
      node("auths.page.integrations.policy/1", "/developers/integrations/policy", "Policy", "integration", "Integrate and extend"),
      node("auths.page.integrations.cloud/1", "/developers/integrations/cloud-iam", "Cloud IAM", "integration", "Integrate and extend"),
      node("auths.page.integrations.transport/1", "/developers/integrations/transport", "Transport", "integration", "Integrate and extend"),
      node("auths.page.integrations.capabilities/1", "/developers/integrations/capabilities", "Capabilities", "integration", "Integrate and extend"),
      node("auths.page.integrations.profile-kit/1", "/developers/integrations/profile-kit", "Profile kit", "integration", "Integrate and extend"),
    ]),
    node("auths.page.developers.extensions/1", "/developers/extension-kits", "Extension kits", "guide", "Integrate and extend"),
    node("auths.page.developers.examples/1", "/developers/examples", "Examples", "landing", "Integrate and extend"),
    node("auths.page.developers.releases/1", "/developers/releases", "Releases", "reference", "Releases"),
  ]),
  reference: node("auths.page.reference/1", "/reference", "Reference", "landing", "Reference", [
    node("auths.page.reference.sdk/1", "/reference/sdk", "SDK reference", "reference", "SDK", [
      node("auths.page.reference.sdk.rust/1", "/reference/sdk/rust", "Rust SDK", "reference", "SDK"),
      node("auths.page.reference.sdk.typescript/1", "/reference/sdk/typescript", "TypeScript SDK", "reference", "SDK"),
      node("auths.page.reference.sdk.python/1", "/reference/sdk/python", "Python SDK", "reference", "SDK"),
    ]),
    node("auths.page.reference.runtime-api/1", "/reference/runtime-api", "Runtime API", "reference", "Runtime"),
    node("auths.page.reference.cli/1", "/reference/cli", "CLI", "reference", "Lookup"),
    node("auths.page.reference.profiles/1", "/reference/profiles", "Profiles", "reference", "Lookup"),
    node("auths.page.reference.errors/1", "/reference/errors", "Errors", "reference", "Lookup"),
    node("auths.page.reference.schemas/1", "/reference/schemas", "Schemas", "reference", "Lookup"),
    node("auths.page.reference.evidence/1", "/reference/evidence", "Evidence", "reference", "Lookup"),
    node("auths.page.reference.manifest/1", "/reference/manifest.json", "Reference manifest", "reference", "Machine readable"),
  ]),
  assurance: node("auths.page.assurance.evidence/1", "/assurance", "Assurance", "landing", "Assurance", [
    node("auths.page.assurance.semantics/1", "/assurance/semantics", "Semantics", "concept", "Claims"),
    node("auths.page.assurance.authority/1", "/assurance/authority", "Authority", "concept", "Claims"),
    node("auths.page.assurance.execution/1", "/assurance/execution", "Execution", "concept", "Claims"),
    node("auths.page.assurance.disclosure/1", "/assurance/disclosure", "Disclosure", "concept", "Claims"),
    node("auths.page.assurance.cross-language/1", "/assurance/cross-language", "Cross-language", "reference", "Evidence"),
    node("auths.page.assurance.formal/1", "/assurance/formal", "Formal", "reference", "Evidence"),
    node("auths.page.assurance.adversarial/1", "/assurance/adversarial", "Adversarial", "reference", "Evidence"),
    node("auths.page.assurance.supply-chain/1", "/assurance/supply-chain", "Supply chain", "reference", "Evidence"),
    node("auths.page.assurance.limitations/1", "/assurance/limitations", "Limitations", "concept", "Limits"),
  ]),
};

const identity = /^[a-z0-9.-]+\/[1-9][0-9]*$/;

function flatten(section: SiteSection, input: TreeInput, parent: string | null, order: number): SiteTreeNode[] {
  const current: SiteTreeNode = Object.freeze({
    id: input.id,
    path: input.path,
    title: input.title,
    pageType: input.type,
    section,
    parent,
    navGroup: input.group,
    order,
  });
  return [current, ...(input.children ?? []).flatMap((child, index) => flatten(section, child, input.id, index))];
}

const nodes = siteSections.flatMap((section) => flatten(section, trees[section], null, 0));
const ids = new Set<string>();
const paths = new Set<string>();
for (const item of nodes) {
  if (!identity.test(item.id)) throw new TypeError(`invalid page identity ${item.id}`);
  if (ids.has(item.id)) throw new TypeError(`duplicate page identity ${item.id}`);
  if (paths.has(item.path)) throw new TypeError(`duplicate canonical path ${item.path}`);
  ids.add(item.id);
  paths.add(item.path);
}

export const siteTree: readonly SiteTreeNode[] = Object.freeze(nodes);

export function siteNodeById(id: string): SiteTreeNode {
  const item = siteTree.find((candidate) => candidate.id === id);
  if (!item) throw new TypeError(`unknown site page ${id}`);
  return item;
}

export function siteNodeByPath(path: string): SiteTreeNode {
  const normalized = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  const item = siteTree.find((candidate) => candidate.path === normalized);
  if (!item) throw new TypeError(`unknown site path ${normalized}`);
  return item;
}

export function ancestors(id: string): readonly SiteTreeNode[] {
  const result: SiteTreeNode[] = [];
  let current = siteNodeById(id);
  while (current.parent) {
    current = siteNodeById(current.parent);
    result.unshift(current);
  }
  return Object.freeze(result);
}

export function descendants(id: string): readonly SiteTreeNode[] {
  const result: SiteTreeNode[] = [];
  const visit = (parent: string) => {
    for (const child of siteTree.filter((candidate) => candidate.parent === parent).sort((left, right) => left.order - right.order)) {
      result.push(child);
      visit(child.id);
    }
  };
  visit(id);
  return Object.freeze(result);
}

