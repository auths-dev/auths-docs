# TypeScript SDK

`@auths-dev/sdk` is one package with progressively disclosed entry points. Most
applications begin with the root workflow plus a maintained integration and a
closed profile. Applications that only need identity or verification can use
those surfaces without constructing grants, approvals, runtime state, or an
effect-capable workflow.

The root deliberately does not re-export every subpath. Importing from the
boundary you intend to use makes identity, verification, execution, extension,
and test-only code distinguishable in both reviews and package tooling.

## Pick the smallest public entry point

| Entry point | Use it for | It does not do |
| --- | --- | --- |
| `@auths-dev/sdk` | Create, delegate, execute, resume, inspect product results, and handle product errors | Re-export the lower-level identity, verification, profile, framework, or testkit surfaces |
| `@auths-dev/sdk/identity` | Decode, resolve, validate, and authenticate method- and suite-labelled public identities | Grant authority or authorize an effect |
| `@auths-dev/sdk/verify` | Deterministic proof, decision, receipt, inspection, and disclosure verification | Call a provider or return an effect-capable execution handle |
| `@auths-dev/sdk/profiles` | Construct actions and authorities for qualified closed effect domains | Turn an arbitrary operation tag or request object into a provider call |
| `@auths-dev/sdk/integrations` | Select maintained development or production composition boundaries | Make the development composition production durable |
| `@auths-dev/sdk/framework` | Implement the narrowly supported signer and atomic-reservation contracts | Expose internal protocol machinery as an application framework |
| `@auths-dev/sdk/testkit` | Run deterministic adapter and product-waist conformance suites | Provide production state, custody, or diagnostics |

The installed-artifact reference below enumerates symbols from the packed
package declarations and package exports. Source files outside those exports
are not public API.

### Installed TypeScript public API

Source: [`bindings/typescript/api/public-api.txt`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/typescript/api/public-api.txt) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

```text
# Installed @auths-dev/sdk public API v1
# declaration-sha256 2f183f958f4a172c63ddb247dc35e4796301bbf72bc7004b0d39490acb21631f
.	Actor	type
.	approval	value
.	ApprovalPolicy	type
.	Authority	type
.	Auths	type
.	AuthsConfiguration	type
.	AuthsError	value+type
.	AuthsErrorCode	type
.	Completed	type
.	createAuths	value
.	Denied	type
.	doctor	value
.	DoctorMode	type
.	DoctorOptions	type
.	DoctorReport	type
.	DoctorState	type
.	ExecutionReference	value+type
.	ExecutionResult	type
.	Indeterminate	type
.	ProductionAuthority	type
.	ProductionAuthorityResult	type
.	ProductionAuths	type
.	ProductionAuthsOptions	type
.	ProductionCompleted	type
.	ProductionDenied	type
.	ProductionExecutionResult	type
.	ProductionIndeterminate	type
.	ProductionReceipt	type
.	ProductionRecoverable	type
.	ProductionRecoveryReference	type
.	ProductionRejected	type
.	ProductionTransport	type
.	ProductionTransportRequest	type
.	ProductionTransportResponse	type
.	ProductionVerificationResult	type
.	ProductionVerified	type
.	ProductStep	type
.	Receipt	type
.	RecommendedAction	type
.	RecoveryResult	type
.	RetryClass	type
./identity	AuthenticatedDescriptorMessage	type
./identity	AuthenticatedIdentityMessage	type
./identity	DecodedIdentity	type
./identity	DecodedIdentityDescriptor	type
./identity	DecodedSignedIdentityMessage	type
./identity	DescriptorAuthenticationRequest	type
./identity	DescriptorAuthenticationResult	type
./identity	DescriptorSignatureSuiteAdapter	type
./identity	Ed25519RawKeyAuthentication	value+type
./identity	IdentityClient	value+type
./identity	IdentityDescriptorInput	type
./identity	IdentityDescriptorMethodAdapter	type
./identity	IdentityMethodAdapter	type
./identity	IdentityMethodMetadata	type
./identity	IdentityMethodParse	type
./identity	IdentityMethodRegistry	value+type
./identity	IdentityPrincipal	type
./identity	IdentityResolutionRequest	type
./identity	IdentityResolutionResult	type
./identity	loadEd25519RawKeyAuthentication	value
./identity	loadIdentity	value
./identity	loadRawKeyIdentityAdapter	value
./identity	RawKeyIdentityAdapter	value+type
./identity	ResolutionEvidence	type
./identity	ResolvedIdentityDescriptor	type
./identity	SignatureSuiteAdapter	type
./identity	SignatureSuiteMetadata	type
./identity	SignatureSuiteParse	type
./identity	SignatureSuiteRegistry	value+type
./identity	ValidatedIdentity	type
./identity	ValidatedIdentityDescriptor	type
./identity	VerificationMaterialInput	type
./identity	VerificationRelationshipInput	type
./verify	AuthorizedResult	type
./verify	createReceiptDisclosure	value
./verify	DecisionInspection	type
./verify	decodeReceipt	value
./verify	DeniedResult	type
./verify	encodeReceipt	value
./verify	Explanation	type
./verify	ImmutableArtifactCache	value+type
./verify	ImmutableArtifactCacheOptions	type
./verify	IndeterminateResult	type
./verify	inspectDecision	value
./verify	inspectReceipt	value
./verify	InvalidReceiptInspection	type
./verify	loadVerifier	value
./verify	Receipt	type
./verify	ReceiptDisclosureMaterial	type
./verify	ReceiptDisclosureProtector	type
./verify	ReceiptDisclosureStore	type
./verify	ReceiptInspectionCommitments	type
./verify	ReceiptInspectionMetadata	type
./verify	ReceiptInspectionProfile	type
./verify	ReceiptInspectionResult	type
./verify	ReceiptInspectionSigner	type
./verify	ReceiptSummary	type
./verify	ReceiptSummaryField	type
./verify	ReceiptViewMode	type
./verify	VerdictKind	type
./verify	VerificationBatchOptions	type
./verify	VerificationInput	type
./verify	VerificationMetrics	type
./verify	VerificationOptions	type
./verify	VerificationResult	type
./verify	VerificationStage	type
./verify	VerifiedAction	value+type
./verify	VerifiedDisclosedReceipt	type
./verify	VerifiedOpaqueReceipt	type
./verify	Verifier	value+type
./verify	verifyReceipt	value
./profiles	executeMcpClosed	value
./profiles	executeMcpPlanClosed	value
./profiles	githubIssueAddress	value
./profiles	mcp	value
./profiles	McpAction	value+type
./profiles	McpAttestedReceipt	type
./profiles	McpAuthority	type
./profiles	McpClosedProvider	type
./profiles	McpClosedResult	type
./profiles	McpCommand	value+type
./profiles	McpDevelopmentProviderOptions	type
./profiles	McpExecutionCheckpointEvent	type
./profiles	McpExecutionCheckpointStage	type
./profiles	McpExecutionObserver	type
./profiles	McpExecutionResources	type
./profiles	McpExecutionState	type
./profiles	McpGateway	type
./profiles	McpGatewayCall	type
./profiles	McpGatewayError	type
./profiles	McpHandlerCause	type
./profiles	McpHandlerOutcome	type
./profiles	McpPlanClosedResult	type
./profiles	McpProfile	value+type
./profiles	McpProfileOptions	type
./profiles	McpReceipt	type
./profiles	McpReceiptSink	type
./profiles	McpRecoveryCheckpoint	type
./profiles	McpToolAuthority	value+type
./profiles	McpToolContext	type
./profiles	McpToolHandler	type
./profiles	opentofuSavedPlanApply	value
./profiles	postgresqlBoundedUpdate	value
./profiles	ProductionProfile	type
./profiles	ProductionProfileId	type
./profiles	recoverMcpClosed	value
./profiles	resourcesForMcpAuthority	value
./profiles	resumeMcpClosed	value
./integrations	development	value
./integrations	DevelopmentAuthsOptions	type
./integrations	production	value
./integrations	RecoverableDevelopmentAuthsOptions	type
./framework	AtomicReservationRecord	type
./framework	AtomicReservationStore	type
./framework	ControlEvidence	type
./framework	PrincipalDescriptor	type
./framework	ProviderFailureKind	type
./framework	ProviderOperationError	value+type
./framework	Signer	type
./framework	SignerLifecycle	type
./framework	SigningObjectKind	type
./framework	SigningRequest	type
./framework	SigningResponse	type
./testkit	AtomicReservationRecord	type
./testkit	AtomicReservationStoreCandidate	type
./testkit	BoundedApprovalSession	value+type
./testkit	BoundedApprovalSessionOptions	type
./testkit	ByteTransportCandidate	type
./testkit	ByteTransportFactory	type
./testkit	certifyAtomicStore	value
./testkit	certifyByteTransport	value
./testkit	certifyMcpProvider	value
./testkit	certifySigner	value
./testkit	CONFORMANCE_CATALOG	value
./testkit	ConformanceCaseResult	type
./testkit	ConformanceMetadata	type
./testkit	ConformanceReport	type
./testkit	createDiagnosticVerifier	value
./testkit	custodyConformance	value
./testkit	CustodyConformanceCase	type
./testkit	CustodyConformanceOptions	type
./testkit	CustodyConformanceReport	type
./testkit	CustodyConformanceResult	type
./testkit	development	value
./testkit	DiagnosticResult	type
./testkit	DiagnosticVerifier	value+type
./testkit	InMemoryApplicationExecutionStore	value+type
./testkit	McpProviderFactory	type
./testkit	productWaistConformance	value
./testkit	ProductWaistConformanceCase	type
./testkit	ProductWaistConformanceReport	type
./testkit	ProductWaistExpected	type
```

## The shortest protected workflow

The high-level path combines three surfaces:

1. A maintained composition from `/integrations` owns the workflow resources.
2. A qualified closed profile from `/profiles` defines the action, authority,
   verified command, and provider boundary.
3. The root `Auths` object delegates, executes, resumes, and closes those
   resources.

For the current repository workflow, the maintained MCP profile constructs a
tool authority and an exact tool-call action. A closed provider exposes only
configured tool handlers. Native authorization and durable reservation occur
before provider entry.

> Product-owned recipe `03-execute-exact-action` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `completed`. This projection does not synthesize example output.

### TypeScript recipe

Source: [`bindings/recipes/typescript/03-execute-exact-action.ts`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/typescript/03-execute-exact-action.ts) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Put one handler behind a closed provider

Register the only provider operation and create development authority for that exact tool name.

_Pinned source lines 1–14; no output is synthesized._

```ts
import { verifyReceipt } from "@auths-dev/sdk/verify";
import { development } from "@auths-dev/sdk/integrations";
import { mcp } from "@auths-dev/sdk/profiles";

let calls = 0;
const provider = mcp.developmentProvider({
  tools: {
    async publish_report(input) {
      calls += 1;
      return { published: input.report };
    },
  },
});
const auths = await development.createAuths({ authority: mcp.allowTools(["publish_report"]) });
```

#### Step 2: Execute and verify the allowed action

Send the exact profile-owned action, require completion, and verify its returned receipt.

_Pinned source lines 15–22; no output is synthesized._

```ts
try {
  const completed = await auths.execute({
    action: mcp.callTool({ name: "publish_report", arguments: { report: "weekly" } }),
    provider,
    requestId: "recipe-three-success",
  });
  if (completed.kind !== "completed") throw new Error(`unexpected result: ${completed.kind}`);
  await verifyReceipt(completed.receipt);
```

#### Step 3: Deny an undeclared action before entry

Request a different tool and prove the provider-call counter did not advance.

_Pinned source lines 23–28; no output is synthesized._

```ts
  const denied = await auths.execute({
    action: mcp.callTool({ name: "delete_report", arguments: { report: "weekly" } }),
    provider,
    requestId: "recipe-three-denied",
  });
  if (denied.kind !== "denied" || calls !== 1) throw new Error("undeclared effect reached provider");
```

#### Step 4: Report the trace and close owned state

Emit the declared result and close the development runtime even when the workflow throws.

_Pinned source lines 29–32; no output is synthesized._

```ts
  console.log(JSON.stringify({ recipe: "03-execute-exact-action", outcome: completed.kind, denied: true, calls }));
} finally {
  await auths.close();
}
```

## Handle closed results exhaustively

Execution returns a closed union covering completed, denied, indeterminate,
and recovery outcomes. Ordered-plan execution carries the corresponding plan
completion or plan-recovery shape.

- A completed result carries the provider result and receipt.
- A denied or indeterminate result never means the provider was called.
- An exact replay returns the recorded outcome without a second effect.
- A recoverable result carries an SDK-minted opaque execution reference. Resume
  the same execution; do not serialize an application-crafted substitute or
  blindly invoke the provider again.
- A conflict means the execution identity is already bound to incompatible
  commitments or state and must stop.

Use the discriminant, stable code, and typed error fields. Do not branch on
human-readable messages.

## Verification stays effect-free

The `/verify` surface accepts explicit proof, canonical-action, and trusted-
context bytes and exposes verification, receipt verification, inert
inspection, and bounded receipt disclosure. A verifier result can tell you
that authority was established, but it does not become the product runtime's
sealed command.

This distinction makes it safe to build auditors, gateways, offline checkers,
and UI inspection tools without accidentally acquiring provider authority.
Differential diagnostic tools remain under `/testkit` rather than the normal
verification surface.

## Identity can be adopted independently

The `/identity` surface carries canonical method- and suite-labelled public
identity data. Applications provide or select method and signature-suite
adapters. Successful authentication binds exact message bytes to an identity;
it does not create a capability, approval, grant, or execution permission.

This is useful when a team wants Auths identity packets or transport-neutral
identity exchange before adopting bounded authority.

## Resource ownership

The high-level object owns native sessions, signers, and other composition
resources. Close it in a `finally` block, or use asynchronous explicit resource
management on runtimes that support it. Delegated child sessions are separate
owned resources and must also be closed.

Development and production compositions have different guarantees. The
development composition uses ephemeral keys and in-memory or explicitly
development recovery state. It is not production durable. Production requires
qualified profile integrations, durable atomic reservation, reviewed custody,
receipt persistence and disclosure policy, and explicit reconciliation.

## Runtime and publication status

### TypeScript runtime contract

Source: [`bindings/typescript/sdk-runtime-contract.json`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/typescript/sdk-runtime-contract.json) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

- Package: `@auths-dev/sdk` `1.0.0-rc.1`
- Public entry points: `.`, `./identity`, `./verify`, `./profiles`, `./integrations`, `./framework`, `./testkit`
- Required WASM exports: `authoringAbiVersionV1`, `identityAbiVersionV1`, `encodeIdentityDescriptorV1`, `decodeIdentityDescriptorV1`, `identityDescriptorSigningPreimageV1`, `verifyV1`, `verifyBatchV1`
- Qualified profiles: `auths.mcp/1`
- Publication: repository candidate; registry promotion is not asserted by this snapshot.

Repository-local implementation evidence does not imply that a package has
been published, promoted, or independently reviewed. Publication, promotion,
and independent review remain separate statuses.

## Extension boundary

Use `/framework` only when you are implementing a supported production port.
The current public topology names signer custody and atomic reservation as
framework contracts. Use `/testkit` to certify candidate implementations and
to exercise the product waist.

Do not copy internal workflow classes, protocol objects, or test helpers into
an application adapter merely because they exist in the source tree. A public
extension contract must appear in the packed export map and public API
snapshot.
