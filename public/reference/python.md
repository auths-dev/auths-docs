# Python SDK

The `auths` wheel exposes the same product topology as the TypeScript package
using idiomatic Python modules and native-backed types. Most applications begin
with the root workflow, `auths.integrations`, and `auths.profiles`. Identity and
effect-free verification remain independently usable.

Installed wheels include the native implementation, so a normal consumer does
not need a Rust toolchain. Exact supported Python versions, platforms, wheel
ABI, and distribution status must come from the installed wheel and runtime
contract shown below.

## Pick the smallest public module

| Module | Use it for | It does not do |
| --- | --- | --- |
| `auths` | Create, delegate, execute, resume, inspect product results, and handle product errors | Re-export every lower-level module |
| `auths.identity` | Decode, resolve, validate, and authenticate method- and suite-labelled identities | Grant authority or authorize an effect |
| `auths.verify` | Verify proofs, decisions, and receipts; inspect inert projections; create bounded disclosures | Call a provider or return an effect-capable execution object |
| `auths.profiles` | Construct actions and authorities for qualified closed effect domains | Accept an arbitrary provider operation or payload |
| `auths.integrations` | Select maintained development and production composition boundaries, plus identity transport integration | Make development state or keys production-ready |
| `auths.framework` | Implement the proven signer and atomic-reservation contracts | Reimplement core semantics in Python |
| `auths.testkit` | Certify adapters and exercise deterministic conformance suites | Provide production custody, persistence, or telemetry |

All intended public modules use explicit `__all__` declarations and installed-
wheel typing checks. A source module that does not appear in the installed
public inventory is not an application API.

### Installed Python public API

Source: [`bindings/python/api/public-api.txt`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/python/api/public-api.txt) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

```text
[auths]
Actor
Approval
Authority
Auths
AuthsError
AuthsErrorCode
Completed
Denied
DoctorReport
ExecutionReference
ExecutionResult
Indeterminate
ProductStep
ProductionAuthority
ProductionAuthorityResult
ProductionAuths
ProductionCompleted
ProductionDenied
ProductionExecutionResult
ProductionIndeterminate
ProductionReceipt
ProductionRecoverable
ProductionRecoveryReference
ProductionRejected
ProductionTransport
ProductionTransportRequest
ProductionTransportResponse
ProductionVerificationResult
ProductionVerified
Receipt
RecommendedAction
RecoveryResult
RetryClass
create_auths
doctor

[auths.identity]
AuthenticatedIdentity
DecodedIdentity
Ed25519SignatureSuite
IdentityMethod
IdentityPrincipal
IdentityRegistry
IdentityResolver
RawKeyIdentityMethod
ResolutionEvidence
ResolvedIdentity
ResolvedIdentityRecord
ResolverIdentityMethod
SignatureSuite
ValidatedIdentity
VerificationMaterial
VerificationRelationship
decode_identity
encode_identity
encode_raw_key_identity

[auths.verify]
ApprovalInspection
Authorized
DecisionCommitments
DecisionInspection
DecisionSummary
Denied
Explanation
Indeterminate
InspectionMetrics
InvalidReceiptInspection
KernelSummary
Receipt
ReceiptDisclosureMaterial
ReceiptDisclosureProtector
ReceiptDisclosureStore
ReceiptInspectionCommitments
ReceiptInspectionMetadata
ReceiptInspectionProfile
ReceiptInspectionResult
ReceiptInspectionSigner
ReceiptSummary
ReceiptSummaryField
ReceiptViewMode
VerificationInput
VerificationMetrics
VerificationResult
VerifiedDisclosedReceipt
VerifiedOpaqueReceipt
create_receipt_disclosure
decode_receipt
encode_receipt
inspect_decision
inspect_receipt
verify
verify_many
verify_receipt

[auths.profiles]
DevelopmentMcpProvider
McpAction
McpClosedProvider
McpCompleted
McpExecutionCheckpointEvent
McpExecutionCheckpointStage
McpExecutionObserver
McpHandlerOutcome
McpPlan
McpPlanCompleted
McpPlanRecoveryResult
McpRecoverable
McpToolAuthority
McpToolContext
ProductionProfile
ProductionProfileId
github_issue_address
mcp
opentofu_saved_plan_apply
postgresql_bounded_update

[auths.integrations]
FrameworkAdapter
IdentityTransport
development
exchange_identity
production

[auths.framework]
AtomicReservationRecord
AtomicReservationStore
ControlEvidence
PrincipalDescriptor
ProviderFailureKind
ProviderOperationError
Signer
SignerLifecycle
SigningObjectKind
SigningRequest
SigningResponse

[auths.testkit]
ADAPTER_CONTRACT_VERSION
AtomicReservationRecord
AtomicReservationStoreCandidate
ByteTransportCandidate
CONFORMANCE_CATALOG
ConformanceCaseResult
ConformanceMetadata
ConformanceReport
DevelopmentApproval
DevelopmentEd25519Signer
DevelopmentIdentityMethod
DevelopmentReceiptAttestor
DevelopmentSignatureSuite
DevelopmentSigner
DiagnosticEngine
DiagnosticExplanation
DiagnosticResult
DiagnosticVerifier
FixedClock
MemoryGateway
ProductWaistConformanceReport
ProductWaistExpected
RecordingTelemetry
certify_atomic_store
certify_byte_transport
certify_mcp_provider
certify_signer
check_approval_provider
check_identity_method
check_signer
check_telemetry
create_diagnostic_verifier
product_waist_conformance
```

## The shortest protected workflow

The normal async workflow is:

1. Construct an exact authority and action through a qualified profile.
2. Supply a closed provider whose handlers expose only configured operations.
3. Open a maintained Auths composition with `async with`.
4. Execute and exhaustively handle the closed result.
5. Let the context manager close owned signers and native sessions.

> Product-owned recipe `03-execute-exact-action` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `completed`. This projection does not synthesize example output.

### Python recipe

> **Qualification blocked — Python source does not match the pinned public API.**
>
> The pinned recipe imports `verify_receipt` from `auths`, while the pinned installed API exports it only from `auths.verify`. The source is retained for review but must not be presented as runnable until the product recipe is corrected and re-executed.

Source: [`bindings/recipes/python/03_execute_exact_action.py`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/python/03_execute_exact_action.py) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Put one handler behind a closed provider

Register the only provider operation and count every entry into that effect boundary.

_Pinned source lines 1–19; no output is synthesized._

```python
from __future__ import annotations

import asyncio
import json

from auths import verify_receipt
from auths.integrations import development
from auths.profiles import mcp


async def main() -> None:
    calls = 0

    async def publish_report(arguments, _context):
        nonlocal calls
        calls += 1
        return {"published": arguments["report"]}

    provider = mcp.development_provider(tools={"publish_report": publish_report})
```

#### Step 2: Execute and verify the allowed action

Open the owned development session, execute the exact action, and verify its receipt.

_Pinned source lines 20–30; no output is synthesized._

```python
    async with development.create_auths(
        authority=mcp.allow_tools(["publish_report"])
    ) as auths:
        completed = await auths.execute(
            action=mcp.call_tool(name="publish_report", arguments={"report": "weekly"}),
            provider=provider,
            request_id="recipe-three-success",
        )
        if completed.kind != "completed":
            raise RuntimeError(f"unexpected result: {completed.kind}")
        verify_receipt(completed.receipt)
```

#### Step 3: Deny an undeclared action before entry

Request a different tool and prove the provider-call counter stayed at one.

_Pinned source lines 31–37; no output is synthesized._

```python
        denied = await auths.execute(
            action=mcp.call_tool(name="delete_report", arguments={"report": "weekly"}),
            provider=provider,
            request_id="recipe-three-denied",
        )
        if denied.kind != "denied" or calls != 1:
            raise RuntimeError("undeclared effect reached provider")
```

#### Step 4: Report the trace through the owned entry point

Leave the session before emitting the declared result, then run the asynchronous entry point.

_Pinned source lines 38–51; no output is synthesized._

```python
    print(
        json.dumps(
            {
                "recipe": "03-execute-exact-action",
                "outcome": "completed",
                "denied": True,
                "calls": calls,
            }
        )
    )


if __name__ == "__main__":
    asyncio.run(main())
```

The pinned recipe currently fails its public-import check: it imports
`verify_receipt` from `auths`, while the pinned public inventory exports that
symbol from `auths.verify`. This recipe remains qualification-blocked until its
source and public import agree; a TypeScript result is not Python evidence.
Publication requires the recipe to execute against the same wheel used to
generate the reference.

## Async ownership is part of correctness

Use `async with` for the normal lifecycle. Applications that cannot use a
context manager may explicitly `await auths.aclose()`. Both paths are intended
to be idempotent and release the resources owned by the composition.

Delegated children are separately owned sessions. Do not assume that garbage
collection will promptly close native sessions, signers, file-backed recovery
state, or provider resources.

## Handle values, not message strings

The high-level API returns typed completed, denied, indeterminate, replay,
conflict, and recoverable values. Expected authorization and recovery outcomes
are not generic exceptions.

- Denied and indeterminate never authorize provider entry.
- Exact replay returns recorded state and must not call the provider again.
- Recoverable state must be resumed with the SDK-minted opaque reference for
  the same execution.
- A conflict is a stop condition, not an invitation to generate a new request
  identifier.

Use the typed discriminant and stable code. Product and adapter exceptions
carry their own error contract; messages are for humans and may be redacted.

## Effect-free verification

`auths.verify` exposes single and batch proof verification, receipt
verification, inert decision and receipt inspection, and bounded disclosure.
It accepts explicit bytes and returns ordinary inspection or verification
values. It cannot mint the native-owned authorization object used by a closed
profile to perform an effect.

This boundary matters in Python because ordinary user code is highly dynamic:
application code must not be able to create an effect-capable authorization
object by setting a flag, constructing a dataclass, or monkey-patching a
wrapper. Native ownership preserves the boundary.

## Standalone identity

`auths.identity` can carry, decode, resolve, and authenticate identities
without importing capabilities, approvals, or runtime execution. Identity
methods and signature suites remain explicit and replaceable. Successful
authentication binds exact bytes to a public identity; it does not authorize
an application action or prevent replay on its own.

## Development and production

The development composition uses ephemeral keys and in-memory state, with an
explicitly development-only recovery option where provided. It is suitable for
learning and local tests, not production durability.

A production composition needs a qualified closed profile, durable atomic
reservation, reviewed signer custody, credential acquisition after
authorization and reservation, receipt retention and access controls,
observability without secret leakage, and profile-specific reconciliation.

Run the bounded doctor command from the installed wheel to inspect runtime,
ABI, semantic-subject, state, and profile facts. It must not read application
secrets or print protocol payloads.

### Python runtime contract

Source: [`bindings/python/sdk-runtime-contract.json`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/python/sdk-runtime-contract.json) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

- Package: `auths` `1.0.0rc1` · `abi3-py39`
- Runtime: CPython `3.9`, `3.10`, `3.11`, `3.12`, `3.13`, `3.14`
- Operating systems: linux, macos, windows
- Public modules: `auths`, `auths.identity`, `auths.verify`, `auths.profiles`, `auths.integrations`, `auths.framework`, `auths.testkit`
- Distribution: wheels `published`; source distribution `not-published`; local compiler required `false`

## Extension boundary and parity

`auths.framework` contains only the narrow supported contracts that Python
applications may implement, including signer custody and atomic reservation.
Candidate implementations should pass the corresponding `auths.testkit`
conformance suite before they are used by a production composition.

Parity with TypeScript means the same product operation, result meaning,
security boundary, and qualified profile—not identical spelling or a shared
implementation in either language. Differential fixtures should prove that
both bindings delegate semantic operations to the same Rust-owned waist.
