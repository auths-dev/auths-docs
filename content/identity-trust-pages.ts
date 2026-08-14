import { concept, guide, integration, landing } from "./page-builders.ts";

const identityScenario = "auths.scenario.identity-swap/1";
const verifyScenario = "auths.scenario.offline-verification/1";
const verifyOperation = { operations: ["auths.operation.verify/1"] } as const;

const identityGuide = (
  id: string,
  description: string,
  outcome: string,
  steps: string,
  failure: string,
  scenario = identityScenario,
) => guide({
  id,
  description,
  scenario,
  outcome,
  prerequisites: "Choose the verification method, suite label, bounded public evidence, and explicit trust inputs. No capability, approval, plan, transport, or provider object is required.",
  steps,
  success: "The verifier binds the exact method, suite, public material, application bytes, and trusted context and returns the same closed outcome in Rust, TypeScript, and Python.",
  failure,
  next: "Keep identity exchange independent. Add bounded authority only if the verified identity must be permitted to perform an effect.",
  dependencies: verifyOperation,
});

const identityIntegration = (id: string, description: string, owner: string, evidence: string) => integration({
  id,
  description,
  scenario: identityScenario,
  ownership: `${owner} owns authentication, issuance, rotation, and account or workload lifecycle. Auths owns parsing the bounded projection and using it only under explicit trusted context.`,
  dataFlow: `${evidence} is resolved into method- and suite-labelled public verification material. That bounded result can authenticate signed application bytes without constructing authority.`,
  secrets: "Private keys, refresh tokens, client secrets, and provider credentials stay in their existing custody systems. Auths identity evidence is public or explicitly bounded verification input.",
  state: "The resolver owns freshness and caching. The verifier receives the selected evidence and time as inputs rather than reaching into ambient identity state.",
  failures: "Unknown issuers, stale evidence, unsupported suites, mismatched methods, ambiguous subjects, and resolver errors are closed outcomes. Authentication never implies authority.",
  limitations: "Auths does not become the identity provider and does not ship every possible adapter. Applications own adapter choice and trust policy behind the stable port.",
  dependencies: verifyOperation,
});

export const identityTrustPages: readonly unknown[] = Object.freeze([
  landing("auths.page.identity-trust/1", "Use keys, identity providers, workload identities, or application resolvers without coupling them to authority.", "Identity answers who or what signed bytes; trust answers why that evidence is acceptable here. Auths keeps both inputs explicit and replaceable, so exchanging a public identity never forces a team to adopt capabilities, approvals, a transport, or a particular cryptographic suite."),
  concept({
    id: "auths.page.identity-trust.tour/1",
    description: "See the independent boundaries between identity evidence, cryptographic suites, trust policy, transport, and authority.",
    model: "An Auths identity projection contains a verification method, suite label, and bounded public evidence. A resolver may obtain that evidence from raw keys, OIDC, SPIFFE, or an application system. Trusted context decides which result is acceptable for one verification.",
    invariants: "Identity evidence authenticates exact bytes; it never grants an effect. Suite adapters verify only their declared material. Transport success supplies bytes, not trust. Authority can refer to an identity without owning its provider or key lifecycle.",
    failures: "Unknown suite, method mismatch, wrong root, stale evidence, resolver ambiguity, and altered application bytes remain distinct closed results. The verifier cannot silently try a different suite or trust source.",
    next: "Choose an identity source, then choose a suite and trust policy. Open Authority only when a verified principal needs bounded permission.",
    dependencies: verifyOperation,
  }),
  landing("auths.page.identity-trust.sources/1", "Choose the system that supplies bounded public verification evidence.", "Raw public keys are the smallest dependency. OIDC and SPIFFE adapters translate established identity evidence. Application resolvers support systems with their own directory or key registry. Each option terminates at the same parse-first identity port."),
  identityGuide("auths.page.identity-trust.sources.raw-keys/1", "Exchange method- and suite-labelled public keys as ordinary bounded data.", "Two peers can exchange a public identity and verify signed application bytes with no authority or approval setup.", "Encode the public material with its exact suite and verification method, send it over any bounded transport, parse it, and verify the signed message under caller-supplied trust.", "Malformed evidence, an unknown suite, a mislabelled key, method mismatch, or changed message bytes fails without invoking any authority logic."),
  identityIntegration("auths.page.identity-trust.sources.oauth-oidc/1", "Resolve OIDC identity into explicit Auths verification evidence without turning a bearer token into authority.", "The OpenID Provider and relying party", "Validated issuer, subject, audience, token time, and key evidence"),
  identityIntegration("auths.page.identity-trust.sources.spiffe/1", "Use SPIFFE workload identity as a replaceable trust input for Auths verification.", "SPIRE and the workload API", "The validated SPIFFE ID, trust domain, bundle, and workload evidence"),
  identityIntegration("auths.page.identity-trust.sources.resolvers/1", "Adapt an application directory or key registry through a narrow resolver port.", "The application resolver", "A bounded lookup key and the resolver's typed verification result"),
  landing("auths.page.identity-trust.suites/1", "Select cryptographic verification independently from identity source and authority semantics.", "Ed25519 and P-256 demonstrate that the identity port is suite-agnostic. A custom adapter can add another classical or post-quantum suite only by declaring its method, evidence shape, parsing limits, and verification behavior."),
  identityGuide("auths.page.identity-trust.suites.ed25519/1", "Use the maintained Ed25519 suite for compact deterministic signatures.", "An Ed25519 identity verifies exact application bytes through the common identity port.", "Parse only the declared Ed25519 evidence shape, bind it to the declared verification method, and verify the signature without falling back to another algorithm.", "Wrong key length, invalid point material, method mismatch, suite relabelling, and signature mutation are rejected as Ed25519-specific failures."),
  identityGuide("auths.page.identity-trust.suites.p256/1", "Use the maintained P-256 suite through the same identity and verification interfaces.", "A P-256 identity can replace Ed25519 without changing application authority or transport code.", "Parse the canonical P-256 public material, require the P-256 suite label, and verify the exact message through the common port.", "Non-canonical points, curve mismatch, suite relabelling, high-level method mismatch, and changed bytes fail without cross-suite guessing."),
  identityGuide("auths.page.identity-trust.suites.custom/1", "Implement a custom or post-quantum suite adapter without changing Auths identity meaning.", "An application-owned adapter can supply a new suite behind the stable parser and verifier ports.", "Assign a stable suite identity, define bounded canonical evidence, parse into an opaque suite-owned key, implement exact-byte verification, and add positive plus adversarial differential fixtures.", "Registration collisions, unbounded evidence, ambiguous encoding, implicit fallback, verification-method mismatch, and non-deterministic outcomes block the adapter."),
  concept({
    id: "auths.page.identity-trust.policy/1",
    description: "Define which issuers, roots, resolvers, suites, audiences, and freshness windows are acceptable.",
    model: "Trust policy is caller-owned input to verification. It selects acceptable roots and issuers, constrains resolver results, allows explicit suites, and establishes the observation time and freshness rules.",
    invariants: "A signature proves possession of a key; trust policy decides whether that key matters here. Policy is explicit, immutable for one decision, and committed into evidence when the workflow requires reproducibility.",
    failures: "Correct signatures under an untrusted root, stale bundle, wrong audience, disabled suite, or ambiguous resolver are not partially trusted. They fail as trust outcomes rather than cryptographic success.",
    next: "Construct the smallest verification context for the application boundary and test every excluded root and suite.",
    dependencies: verifyOperation,
  }),
  identityGuide("auths.page.identity-trust.exchange/1", "Send and receive a public identity as bounded, transport-neutral data.", "A peer can publish identity information over HTTPS, Iroh, a queue, a file, or another transport without importing capabilities.", "Serialize only the method, suite, and bounded public evidence; enforce size limits at ingress; parse before use; and pass the parsed identity to signature verification.", "Transport authentication or delivery does not cure malformed, unsupported, stale, or untrusted identity evidence."),
  identityGuide("auths.page.identity-trust.rotation/1", "Rotate keys or trust roots with explicit overlap, rollback, and negative tests.", "New identity evidence becomes valid during a bounded overlap while existing authority artifacts remain meaningful under their committed verification method.", "Publish the new verification material, add it to explicit trust context, verify both generations during the overlap, cut issuance to the new key, then remove the old root after retained evidence no longer requires it.", "Early root removal, unbounded overlap, rollback to compromised material, method reuse, and stale resolver caches must fail visibly; rotation never silently rewrites authority."),
  concept({
    id: "auths.page.identity-trust.context/1",
    description: "Build the exact trusted context used for one deterministic verification.",
    model: "Trusted context is a parsed value containing roots, issuer or resolver policy, accepted suites, audience, observation time, and relevant freshness limits. Verification receives it explicitly.",
    invariants: "The same artifact and context yield the same outcome across languages. Ambient process configuration, network state, or transport metadata cannot silently change the decision.",
    failures: "Missing time, unknown roots, stale evidence, disabled suites, mismatched audience, or resolver uncertainty returns a closed result rather than manufacturing context.",
    next: "Keep context construction at the application trust boundary and pass only the parsed value into verification.",
    dependencies: verifyOperation,
  }),
  identityGuide("auths.page.identity-trust.testing/1", "Test identity sources, suites, and trust policy with positive and adversarial fixtures.", "The test suite proves identical outcomes for supported identities and stable failures for every excluded shape.", "Run Ed25519 and P-256 success fixtures, then mutate the suite label, verification method, root, freshness, message bytes, and evidence length. Compare normalized Rust, TypeScript, and Python outcomes.", "Any language disagreement, fallback to another suite, network-dependent result, or acceptance of an unknown root fails qualification.", verifyScenario),
]);
