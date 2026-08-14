import { concept, guide, integration, landing, quickstart } from "./page-builders.ts";

const scenarios = {
  agent: "auths.scenario.agent-delegation/1",
  plan: "auths.scenario.approved-plan/1",
  runtime: "auths.scenario.runtime-effect/1",
  recovery: "auths.scenario.recovery/1",
  verify: "auths.scenario.offline-verification/1",
} as const;

const agentOperations = { operations: ["auths.operation.delegate/1", "auths.operation.execute/1", "auths.operation.verify/1"] } as const;

const agentGuide = (id: string, description: string, scenario: string, outcome: string, steps: string, failure: string, next: string) => guide({
  id, description, scenario, outcome,
  prerequisites: "Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.",
  steps,
  success: "The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.",
  failure,
  next,
  dependencies: agentOperations,
});

const agentIntegration = (id: string, description: string, owner: string, flow: string, limitation: string) => integration({
  id, description, scenario: scenarios.agent,
  ownership: `${owner} remains application-owned. Auths owns only the typed authority, native verification, closed execution boundary, and portable evidence composed around it.`,
  dataFlow: flow,
  secrets: "Agent prompts, tool arguments, and Auths artifacts contain no ambient provider credential. The closed gateway acquires credentials only after native authorization and durable reservation.",
  state: "The application owns agent memory and orchestration. Auths runtime state owns uses, budgets, replay, plan progress, recovery, and receipts for protected effects.",
  failures: "Prompt substitution, tool widening, stale identity, transport success, replay, and provider uncertainty remain separate closed outcomes and cannot be converted into success by agent reasoning.",
  limitations: limitation,
  dependencies: agentOperations,
});

export const agentPages: readonly unknown[] = Object.freeze([
  landing("auths.page.agents/1", "Give agents precise tools, approved plans, and verifiable outcomes without ambient credentials.", "An agent may propose work, receive narrower delegated authority, deliver a sealed command, and report a receipt. It cannot mint permission, widen a delegation, treat MCP delivery as authorization, or reach provider credentials directly."),
  concept({
    id: "auths.page.agents.how-it-works/1",
    description: "Separate proposing, approving, authorizing, executing, observing, and verifying.",
    model: "The agent proposes an application action. A trusted issuer creates or delegates bounded authority. Optional approvers sign the exact plan. A closed gateway executes only a native-authorized command. Observers and verifiers receive bounded evidence rather than trusting the agent's account.",
    invariants: "Prompts do not create authority. Every handoff narrows or preserves exact commitments. Identity, MCP, HTTPS, Iroh, approval, and provider authentication each remain independent inputs rather than authorization shortcuts.",
    failures: "Widening, prompt or plan substitution, ambient credentials, transport-only success, replay, exhausted state, and provider uncertainty fail with distinct outcomes that the agent cannot override.",
    next: "Run Delegate one tool, then add plans, multiple agents, or MCP only when the workflow calls for them.",
    dependencies: agentOperations,
  }),
  quickstart("auths.page.agents.delegate-one-tool/1", "Delegate exactly one tool use to an agent and prove a second tool remains prohibited.", scenarios.agent),
  agentGuide("auths.page.agents.delegation/1", "Delegate an exact tool action without giving the agent a broad credential.", scenarios.agent, "The agent receives a child authority restricted by action, resource, time, uses, budget, audience, and depth.", "Create authority at the trusted application boundary, narrow it for the agent's identity and tool call, send the signed child with canonical tool inputs, and execute through the closed gateway.", "Changing the tool, resource, arguments, audience, use count, budget, expiry, depth, or a critical extension is denied before the tool runs.", "Use approved plans when the exact proposed sequence requires review."),
  agentGuide("auths.page.agents.approved-plan/1", "Require human or organizational approval for the exact ordered work an agent proposes.", scenarios.plan, "Approvers review the same plan commitment that the runtime will consume.", "Parse the agent proposal into profile actions, construct the ordered plan, create the approval signing request, collect typed responses, verify the threshold, then execute members in order.", "Prompt changes, member replacement, reordered work, mutation after approval, reused approval responses, unmet threshold, and expired approval deny the plan.", "Add multi-agent handoffs only by delegating a narrower plan or member scope."),
  agentGuide("auths.page.agents.multi-agent/1", "Pass work across multiple agents while narrowing authority at every boundary.", scenarios.agent, "Each agent receives only the subset of actions, resources, budgets, uses, and depth needed for its contribution.", "Model every handoff as an explicit delegation, bind the next agent's identity and audience, retain the signed chain, and execute terminal effects through gateways outside all agent processes.", "A skipped parent, widened child, depth reset, identity substitution, hidden tool, or agent-to-agent ambient credential fails verification.", "Use receipts to verify the complete chain and production patterns to assign human ownership."),
  landing("auths.page.agents.mcp/1", "Use MCP as a tool discovery and delivery layer while Auths remains the authority boundary.", "MCP clients can attach proof to tool calls and protected MCP servers can verify and execute through closed gateways. MCP transport success, server identity, or tool discovery never supplies permission by itself."),
  agentGuide("auths.page.agents.mcp-client/1", "Attach bounded authority to an MCP tool call from an agent client.", scenarios.agent, "The client selects a declared tool profile, canonicalizes its arguments, and submits the call with a narrower proof.", "Discover the tool, parse arguments through its profile, delegate authority to the agent or server audience, attach the sealed Auths command to the MCP request, and preserve the returned receipt.", "A prompt-authored proof, undeclared tool, changed arguments, wrong server audience, transport-only acknowledgement, or replay is rejected.", "Protect the MCP server so provider credentials stay outside the client and model."),
  agentGuide("auths.page.agents.protect-mcp-server/1", "Protect an MCP server tool with native verification, durable reservation, and a closed provider gateway.", scenarios.runtime, "The server exposes useful tool metadata but reaches the underlying effect only after Auths authorizes the exact call.", "Parse MCP inputs, map them through the tool profile, verify attached authority and trusted context, reserve use and budget state, acquire the native gateway handle, execute, and return the bounded outcome and receipt.", "Valid MCP framing, authenticated transport, a known client, or an approval flag cannot bypass missing authority; provider uncertainty stops fresh execution.", "Define tool profiles and the transport boundary explicitly for every exposed effect."),
  agentGuide("auths.page.agents.mcp.profiles/1", "Define canonical action, resource, argument, budget, and receipt mappings for MCP tools.", scenarios.agent, "A tool profile converts bounded MCP arguments into one stable Auths action without embedding transport or provider credentials.", "Version the tool identity, parse bounded arguments, canonicalize the resource and effect bytes, declare critical constraints, and add success plus widening fixtures across all SDKs.", "Unknown tools, unbounded arguments, ambiguous canonicalization, hidden provider parameters, profile version mismatch, and dropped critical constraints fail qualification.", "Keep the profile reusable across MCP transports and agent frameworks."),
  concept({
    id: "auths.page.agents.mcp.transport/1",
    description: "Keep MCP, HTTPS, Iroh, queues, and local calls independent from authorization.",
    model: "Transport moves bounded identity, authority, command, and receipt bytes. Auths parses and verifies those bytes after delivery. A transport adapter may authenticate a peer, but that authentication is only an explicit trust input.",
    invariants: "Successful delivery cannot authorize an effect. Failed delivery cannot consume authority unless the durable execution boundary recorded a reservation. The same artifact verifies regardless of transport.",
    failures: "Duplicate delivery, reordered messages, partial frames, oversized inputs, authenticated-but-unauthorized peers, and transport acknowledgement without provider outcome remain closed.",
    next: "Choose transport for reachability and reliability; choose Auths authority and runtime state for permission and exactly-once effect control.",
    dependencies: agentOperations,
  }),
  agentIntegration("auths.page.agents.identity/1", "Compose agent, workload, user, or application identity without choosing a mandatory identity provider.", "The identity provider, workload system, or application resolver", "Resolve bounded identity evidence, verify the agent's signed proposal, then bind delegation to that explicit principal and audience.", "Identity proves who signed bytes; it cannot decide which tool the agent may run."),
  agentIntegration("auths.page.agents.skills/1", "Package Auths-aware skills and plugins without embedding semantic meaning or secrets in prompts.", "The agent framework, skill registry, and plugin lifecycle", "A versioned skill declares which Auths profile and operation it calls; runtime code parses tool inputs and invokes the SDK outside the language model context.", "A skill is integration convenience, not a new authority source. It cannot replace native verification or gateway isolation."),
  agentGuide("auths.page.agents.production/1", "Operate agent authority with explicit owners for identity, issuance, approval, state, custody, gateways, and reconciliation.", scenarios.recovery, "Agent failures and provider ambiguity have named operators, durable evidence, and safe resume paths.", "Separate proposal from authorization, use least-privilege service identities, keep signers and credentials out of agent processes, monitor stable outcomes, retain bounded receipts, and exercise recovery before production.", "Missing state, signer outage, trust ambiguity, receipt loss, unexplained denial, or provider-unknown outcome stops automation and escalates to its owner.", "Use Production operations for deployment and incident runbooks."),
  agentGuide("auths.page.agents.testing/1", "Test agents against widening, substitution, replay, ambient credentials, and uncertain providers.", scenarios.agent, "The harness proves that a model or orchestrator cannot convert untrusted text or successful delivery into authority.", "Run the permitted tool, then mutate prompt intent, tool name, arguments, plan order, identity, audience, use state, receipt bytes, and provider result. Verify normalized outcomes and provider reachability.", "Any prohibited effect, language disagreement, prompt-derived bypass, automatic fresh retry, or missing evidence is a release-blocking failure.", "Keep adversarial fixtures beside each tool profile and run them against packaged SDKs."),
]);
