import { guide, integration, landing, referencePage } from "./page-builders.ts";

const scenarios = {
  local: "auths.scenario.local-rest-effect/1",
  runtime: "auths.scenario.runtime-effect/1",
  agent: "auths.scenario.agent-delegation/1",
  recovery: "auths.scenario.recovery/1",
  identity: "auths.scenario.identity-swap/1",
  verify: "auths.scenario.offline-verification/1",
} as const;

const operations = [
  "auths.operation.create/1",
  "auths.operation.delegate/1",
  "auths.operation.execute/1",
  "auths.operation.resume/1",
  "auths.operation.verify/1",
] as const;

const developerGuide = (id: string, description: string, scenario: string, outcome: string, prerequisites: string, steps: string, success: string, failure: string, next: string) => guide({
  id, description, scenario, outcome, prerequisites, steps, success, failure, next,
  dependencies: { operations },
});

const composition = (id: string, description: string, owner: string, input: string, limits: string, scenario: string = scenarios.local) => integration({
  id, description, scenario,
  ownership: `${owner} remains authoritative for its domain. Auths owns only the portable bounded authority and native execution or verification semantics at the composition boundary.`,
  dataFlow: `${input} is parsed into an explicit typed input. Auths commits only what its decision or command needs, then returns a stable outcome and bounded evidence.`,
  secrets: "Private identity keys, OAuth tokens, policy data, cloud credentials, transport secrets, and provider credentials remain behind their existing ports. They are never copied into Auths authority.",
  state: "Each adjacent system retains its native lifecycle. Auths stores only uses, budgets, replay, plan, execution, recovery, and receipt state for protected effects.",
  failures: "Malformed input, stale evidence, adapter uncertainty, authority mismatch, replay, and provider ambiguity remain separate closed outcomes with one named owner.",
  limitations: limits,
  dependencies: { operations },
});

const sdkGuide = (id: string, language: string, install: string) => developerGuide(
  id,
  `Install the maintained ${language} SDK and use the same five Auths operations idiomatically.`,
  scenarios.local,
  `A clean ${language} consumer can create, delegate, execute, resume, and verify without reproducing Rust-owned semantics.`,
  `Use a supported ${language} runtime and install the packaged SDK with ${install}. Keep the release contract and examples from that package version.`,
  "Start from the installed local REST effect, switch the global language selector to this SDK, run the permitted request and denial, then follow exact symbols into Reference.",
  "The packaged consumer returns the same normalized outcomes and receipt commitments as Rust and the other maintained SDK.",
  "Missing native artifacts, unsupported runtime, type mismatch, ABI mismatch, semantic drift, or a language-owned authorization object fails installation or qualification.",
  "Use SDK parity to compare maintained coverage and Runtime API when the application should not load a native extension.",
);

export const developerPages: readonly unknown[] = Object.freeze([
  landing("auths.page.developers/1", "Choose an SDK, call the runtime, use the CLI, test failures, compose adjacent systems, and build application profiles.", "Developer documentation begins with outcome-oriented indexes. Exact signatures and endpoints live in generated Reference; editorial pages explain how to choose and combine those facts without copying them."),
  landing("auths.page.developers.quickstarts/1", "Choose a qualified installed-artifact project and continue in Get started.", "Use Local REST effect for an in-process SDK boundary, Runtime effect for the HTTPS service, Agent delegation for tools, Approved plan for exact review, Offline verification for inert evidence, Recovery for ambiguous outcomes, or Identity swap for agility. The maintained projects live under Get started so there is one runnable source."),
  landing("auths.page.developers.sdks/1", "Choose Rust, TypeScript, or Python without changing Auths semantics.", "Rust owns semantic behavior. TypeScript and Python call native operations through narrow bindings and expose idiomatic types. The generated SDK reference keeps signatures and release identity synchronized; these pages help choose a runtime and packaging model."),
  sdkGuide("auths.page.developers.sdks.rust/1", "Rust", "cargo add auths-sdk"),
  sdkGuide("auths.page.developers.sdks.typescript/1", "TypeScript", "npm install @auths-dev/sdk"),
  sdkGuide("auths.page.developers.sdks.python/1", "Python", "python -m pip install auths"),
  referencePage({
    id: "auths.page.developers.sdks.parity/1",
    description: "Inspect maintained operation, outcome, fixture, and packaging parity across Rust, TypeScript, and Python.",
    factKind: "operation", fact: "auths.operation.create/1",
    orientation: "Parity means identical semantic operations, accepted and rejected fixtures, normalized outcomes, and receipt bytes. It does not require language APIs to ignore their own idioms.",
    usage: "Use the generated matrix to confirm create, delegate, execute, resume, verify, inspection, and diagnostics coverage for the selected release before choosing an SDK.",
    source: "The release bundle, packaged API inventories, and differential fixtures generate the matrix. Editorial pages do not hand-maintain method lists.",
  }),
  developerGuide("auths.page.developers.runtime-api/1", "Call the production HTTPS runtime from any language or service boundary.", scenarios.runtime, "A client checks health and version, submits bounded authority and sealed commands, handles closed outcomes, resumes existing executions, and requests authorized receipt views.", "Use one HTTPS origin whose release identity and trust are explicitly configured. Keep provider credentials, signer custody, and durable state behind the service.", "Call health and version first, create or bring authority, execute with an idempotency commitment, switch on the complete outcome union, resume only by opaque reference, and verify the returned receipt.", "A packaged consumer completes once and the exact Runtime API reference matches the deployed contract digest.", "Non-HTTPS endpoints, version mismatch, unknown outcome, invalid request, timeout after provider access, or missing receipt cannot be treated as success.", "Open generated Runtime API reference for exact methods, paths, limits, and schemas."),
  developerGuide("auths.page.developers.cli/1", "Choose supported terminal workflows without mistaking repository tooling for a public product CLI.", scenarios.verify, "A terminal user can run installed SDK scripts or call the Runtime API while preserving the same typed outcomes and evidence.", "The selected prelaunch release does not declare a general-purpose public Auths CLI. Use a maintained SDK or the HTTPS Runtime API; repository-only cargo xtask commands are contributor tooling.", "Run the offline verification project from a clean consumer, or call health and version with the documented Runtime API request. Keep inputs in bounded files and switch on machine-readable outcomes.", "Terminal workflows return the same verified result as application code and do not expose provider credentials or unrestricted receipt views.", "An undocumented binary, copied contributor command, ambiguous config, full disclosure without authority, or automatic provider retry is unsupported.", "Use the generated SDK or Runtime API reference. A future public CLI must first enter the immutable release contract."),
  developerGuide("auths.page.developers.testing/1", "Test success, denial, mutation, replay, recovery, and cross-language parity with deterministic fixtures.", scenarios.agent, "Application tests prove the effect boundary and prohibited variants without relying on mock authorization logic.", "Install packaged SDKs, use deterministic keys and clocks only in testkit, isolate provider substitutes, and name the exact stable outcome each negative case expects.", "Run permitted, changed bytes, widened delegation, expired, revoked, replayed, over-budget, plan substitution, transport-only, provider-unknown, and disclosure-denial fixtures.", "All languages agree, prohibited providers are untouched, and every executable example is traced to a qualified scenario.", "Snapshot-only output, live network dependence, broad mocks, ignored indeterminate states, or language-specific semantic assertions fails the test design.", "Add the fixtures to CI and inspect exact generated errors and evidence."),
  referencePage({ id: "auths.page.developers.errors/1", description: "Handle the complete closed outcome and error surface without collapsing uncertainty into exceptions or booleans.", factKind: "endpoint", fact: "auths.endpoint.executions/1", orientation: "Parse errors, denials, indeterminate lifecycle results, provider failures, provider-unknown outcomes, and terminal successes mean different things. SDKs use typed results; the Runtime API uses closed response schemas.", usage: "Switch exhaustively on the generated union. Retry only transport failures known to precede reservation; Resume an existing reference after reservation; reconcile provider unknown; treat unknown future variants as closed.", source: "Outcome identities and shapes are generated from the release Runtime contract and SDK declarations." }),
  referencePage({ id: "auths.page.developers.versioning/1", description: "Pin semantic identities, SDK packages, Runtime contracts, profiles, schemas, and evidence to a release.", factKind: "endpoint", fact: "auths.endpoint.version/1", orientation: "Auths versions wire meaning and public surfaces explicitly. A package version alone is not permission to mix contracts, profiles, or generated documentation from another release.", usage: "Check the Runtime version endpoint, compare its contract digest with installed artifacts, and qualify state plus fixtures before upgrade or rollback.", source: "Version and digest data come from the immutable release bundle selected by the documentation build." }),
  landing("auths.page.integrations.composition/1", "Compose Auths with identity, policy, cloud, transport, and capability systems through explicit ports.", "Auths is most useful beside existing systems. Every integration page states what the adjacent system owns, what enters Auths, where secrets and state remain, which failures belong to whom, and what the composition does not promise."),
  composition("auths.page.integrations.identity-trust/1", "Compose raw keys, OIDC, SPIFFE, or application identity resolvers.", "The identity and trust system", "Validated method-, suite-, issuer-, subject-, audience-, and freshness-labelled evidence", "Authentication remains independent from authority and Auths does not become the directory or identity provider.", scenarios.identity),
  composition("auths.page.integrations.policy/1", "Use Cedar, OPA, or relationship-based authorization as explicit policy context.", "The policy engine and its data owners", "A bounded decision, policy identity, relevant context commitment, and observation time", "Auths does not reimplement the policy language or pretend a policy decision alone authorizes an exact effect."),
  composition("auths.page.integrations.cloud/1", "Acquire short-lived cloud credentials only inside a closed gateway after Auths authorization.", "Cloud IAM and the provider account", "A sealed provider-independent command mapped to one least-privilege cloud operation", "Cloud IAM remains necessary for provider access; Auths adds portable exact authority, lifecycle, recovery, and receipts rather than replacing the cloud control plane.", scenarios.runtime),
  composition("auths.page.integrations.transport/1", "Carry bounded Auths bytes over HTTPS, Iroh, queues, files, or application transports.", "The transport and network operators", "Bounded framed identity, authority, command, or receipt bytes", "Delivery, channel authentication, and peer reachability never become authorization, and Auths does not prescribe a single network."),
  composition("auths.page.integrations.capabilities/1", "Import or compose UCAN, Biscuit, macaroons, or another capability result without conflating semantics.", "The capability protocol and its verifier", "A verified, bounded capability projection with its original evidence identity", "Auths does not claim identical semantics or silently translate unsupported caveats; applications must profile the exact overlap and external state.", scenarios.agent),
  composition("auths.page.integrations.profile-kit/1", "Build an application-owned profile for actions, resources, commands, budgets, and safe receipt fields.", "The application domain team", "Bounded canonical domain inputs and explicit provider-independent command mappings", "Profile kit does not own identity adapters, transports, stores, custody, approval vendors, or provider credentials."),
  developerGuide("auths.page.developers.extensions/1", "Implement identity, suite, trust, status, approval, custody, state, transport, gateway, or profile ports.", scenarios.identity, "A replaceable adapter satisfies a narrow typed contract and conformance suite without changing core semantics.", "Choose exactly one port, read its ownership and threat boundary, and start from the maintained in-memory or reference adapter rather than a second semantic implementation.", "Parse bounded inputs into opaque adapter-owned types, implement stable closed outcomes, add positive plus adversarial fixtures, and qualify failures, concurrency, cancellation, and observability.", "The adapter can be swapped without changing application authority artifacts or the other ports.", "Implicit fallbacks, secret leakage, unbounded parsing, language-specific semantic decisions, swallowed uncertainty, or cross-port dependencies fail review.", "Publish the adapter independently when Auths should not own its lifecycle."),
  landing("auths.page.developers.examples/1", "Find complete examples by outcome, boundary, and deployment maturity.", "Start with installed quickstarts, then use the live incident-response demo for multi-party workflows, interoperability fixtures for composition, and the field lab for real cloud evidence. Each example states whether it is deterministic, production-shaped, or production-ready."),
  referencePage({ id: "auths.page.developers.releases/1", description: "Inspect release notes, package support, contracts, evidence, and known limitations for one Auths release.", factKind: "endpoint", fact: "auths.endpoint.version/1", orientation: "A release joins Rust crates, maintained SDK packages, Runtime contracts, profiles, schemas, fixtures, assurance claims, documentation, and supply-chain evidence under one identity.", usage: "Review breaking semantic identities, supported runtimes, state migrations, profile changes, evidence withdrawals, and known limits before deployment.", source: "The release page is rendered from signed or checksummed release artifacts and the exact source revisions that produced them." }),
]);
