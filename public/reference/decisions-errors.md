# Decisions, errors, and safe responses

Auths gives you two different kinds of answer. The offline verifier tells you
whether the supplied proof establishes authority for one exact action. The
outer runtime tells you what happened while reserving or performing that
action. Treating those answers as one generic success/error flag is unsafe.

The first question is always: **may this action execute?** Only an authorized
verdict can cross that boundary, and authorization still does not mean the
provider has been called or that the effect succeeded.

## The three verifier decisions

### Authorized

The proof, trusted context, authority chain, status, assurance, and action
binding checks all passed. The result is authorization for the canonical
action supplied to this verification—not for a similar object reconstructed
from an HTTP request or application model.

An authorized result is an input to the execution plane. Channel policy,
replay, stateful budgets, application policy, durable reservation, and the
closed profile gateway may still stop execution.

### Denied

The trustworthy facts available to the verifier establish that the request is
invalid or outside the authority supplied. Examples include an invalid
signature, an expanded delegation, a revoked grant, an action-body mismatch,
or a local policy denial.

Repeating the same inputs cannot change a deterministic denial. Do not retry
through a weaker verifier, remove a required check, or send the unverified
request directly to the provider. Change the action, obtain appropriate
authority, or correct the invalid proof.

### Indeterminate

The verifier could not establish a required trustworthy fact or did not have
an exact implementation needed by the request. Missing fresh status,
unavailable historical evidence, or an unsupported principal method are
indeterminate rather than denied.

Indeterminate is still non-executable. A retry is meaningful only when the
host supplies new trusted facts or installs the exact missing implementation.
Repeatedly submitting the same inputs is not recovery.

```mermaid
flowchart LR
  V["Verify exact proof + action + context"] --> A{"Verdict"}
  A -->|Authorized| G["Continue through runtime gates"]
  A -->|Denied| D["Change request or authority"]
  A -->|Indeterminate| I["Supply trustworthy facts or exact support"]
  G --> R{"Runtime outcome"}
  R -->|Completed| C["Return result and receipt"]
  R -->|Exact replay| E["Return recorded result; no provider re-entry"]
  R -->|Recoverable or provider unknown| X["Resume or reconcile the same execution"]
```

## Safe response matrix

| Outcome | Could the provider have been reached? | Safe response |
| --- | ---: | --- |
| `authorized` verifier decision | No; the pure verifier performs no I/O | Continue only through the configured runtime and closed profile gateway. |
| `denied` verifier decision | No | Correct the request or authority. Do not weaken verification or retry identical inputs. |
| `indeterminate` verifier decision | No | Supply new trusted facts or exact implementation support, then verify again. |
| `completed` execution result | Yes, with a recorded terminal result | Return the result and receipt. Reuse the recorded result for the same execution identity. |
| `exact-replay` runtime result | It was reached by the original execution, not this replay | Return the original recorded outcome. Do not call the provider again. |
| `not-applied` runtime result | The runtime established that the effect was not applied | Follow the profile's recovery contract; never construct a replacement command from unchecked input. |
| `conflict` runtime result | Possibly | Stop. The execution identity is already bound to different commitments or state. Investigate rather than retrying. |
| `recoverable` runtime result | Possibly, including an ambiguous response | Preserve the opaque execution reference and resume or reconcile that same execution. Never mint a replacement reference or blindly retry. |

The public SDKs expose closed result variants rather than exceptions for these
expected workflow outcomes. Programming errors, malformed SDK inputs, broken
adapter contracts, or unavailable infrastructure can still surface as typed
product errors. Handle them using the product error registry; do not infer a
retry policy from message text.

## Stable codes are protocol data

A stable verifier code identifies the deterministic first failure and the
stage that produced it. Codes use exact hyphenated protocol values such as
`action-body-mismatch`; locally translated aliases are not interchangeable.

Never translate a hyphenated stable code into a language-local alias. The
table below comes from the normative V1 taxonomy and preserves the distinction
between denied codes, indeterminate requirements, outer runtime failures, and
codes reserved but not emitted by a conforming V1 verifier.

### Pinned stable failure taxonomy

Source: [`core/spec/v1/error-codes.md`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/core/spec/v1/error-codes.md) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

### Stable Failure Taxonomy — V1

The enforcement decision is binary: executable or not executable. The proof
verifier retains three diagnostic classes.

#### Authorized

| Code | Meaning |
|---|---|
| `authorized` | Every proof, authority, status, assurance, and action-binding check passed |

#### Denied

| Code | Stage | Meaning |
|---|---|---|
| `malformed-proof` | decode | Input is not a complete bounded V1 object |
| `non-canonical-proof` | decode | Encoding or set order is not canonical |
| `resource-limit-exceeded` | any | Configured byte, count, depth, signature, or work limit exceeded |
| `digest-mismatch` | resolve | Content does not match its identifier |
| `duplicate-object` | resolve | Duplicate identifier or semantic object |
| `missing-reference` | resolve | Required digest reference is absent |
| `unused-critical-evidence` | resolve | Critical evidence is unconsumed |
| `invalid-signature` | control | Cryptographic signature is invalid |
| `principal-method-mismatch` | control | Principal and selected method disagree |
| `verification-method-mismatch` | control | Verification method is not valid for principal/purpose |
| `signature-suite-mismatch` | control | Suite and key are incompatible |
| `untrusted-root` | authority | No scoped local anchor covers the root |
| `broken-grant-chain` | authority | Issuer, subject, parent, actor, or profile linkage is broken |
| `delegation-expanded` | authority | A child widened an authority dimension |
| `permission-not-granted` | authority | Terminal authority lacks the exact permission |
| `action-constraint-mismatch` | authority | Body digest is outside the granted constraint |
| `budget-ceiling-exceeded` | authority | Requested budget exceeds or mismatches the signed ceiling |
| `composition-requirement-not-met` | authority | Authorized branches do not satisfy the trusted expected plan, quorum, actor-diversity, or root-diversity obligation |
| `plan-action-mismatch` | action | Branches bind different action meaning or plan |
| `action-body-mismatch` | action | Canonical body digest differs |
| `audience-mismatch` | action | Audience differs from verifier context |
| `challenge-mismatch` | action | Challenge differs from verifier context |
| `action-outside-validity` | action | Action is not live |
| `principal-revoked` | status | Accepted status says principal is revoked |
| `grant-revoked` | status | Accepted status says grant or ancestor is revoked |
| `status-sequence-rollback` | status | Status sequence moves backwards |
| `status-method-mismatch` | status | Subject status exists only under another exact method |
| `status-issuer-untrusted` | status | A valid status signature was made by an issuer outside snapshot trust |
| `registry-manifest-mismatch` | control | Context manifest differs from the immutable executable registry |
| `verifier-configuration-mismatch` | control | Context configuration commitment differs from the exact executable adapter and registry configuration |
| `resource-namespace-mismatch` | authority | Selected matcher rejects every root namespace |
| `critical-extension-unknown` | extension | Required extension is not registered |
| `attachment-missing` | action | Required signed attachment bytes are absent |
| `attachment-digest-mismatch` | action | Detached bytes do not hash to the signed identifier |
| `attachment-length-mismatch` | action | Detached byte length differs from the signed length |
| `duplicate-attachment` | resolve/action | An attachment identifier occurs more than once |
| `unused-critical-attachment` | action | Signed descriptors and supplied detached inputs do not correspond |
| `opaque-attachment-not-allowed` | action | Encrypted bytes were supplied where opaque verification was not signed as acceptable |
| `local-policy-denied` | policy | Explicit local policy rejects established facts |

#### Indeterminate

| Code | Stage | Meaning |
|---|---|---|
| `unsupported-protocol` | decode | Protocol major is not supported |
| `unsupported-principal-method` | control | Required method is not registered |
| `unsupported-signature-suite` | control | Required suite is not registered |
| `unsupported-evidence-type` | evidence | Evidence verifier is unavailable |
| `unsupported-status-method` | status | Required status verifier is unavailable |
| `unsupported-profile` | action | Required profile/version is unavailable |
| `unsupported-profile-policy` | policy | Accepted profile-policy ID has no exact executable handler |
| `unsupported-resource-matcher` | authority | Accepted resource matcher has no exact executable handler |
| `unsupported-budget-algebra` | authority | Accepted budget algebra has no exact executable handler |
| `unsupported-critical-extension` | extension | Accepted critical extension has no exact executable handler |
| `unsupported-assurance-claim` | assurance | An adapter emitted a claim without an accepted exact handler |
| `missing-principal-evidence` | control | Required control fact cannot be established |
| `missing-principal-status` | status | Required principal status is absent |
| `missing-grant-status` | status | Required grant status is absent |
| `stale-status` | status | Status exists but is not fresh enough |
| `historical-state-unavailable` | evidence | Historical control/existence cannot be established |
| `assurance-requirement-not-met` | assurance | Required parameterized claim is absent |
| `external-fact-unavailable` | evidence | Required bounded external fact was not supplied |

#### Outer runtime failures

These are never Auths authorization verdicts:

| Code | Meaning |
|---|---|
| `challenge-unknown` | Challenge was not issued |
| `challenge-expired` | Challenge expired |
| `challenge-consumed` | Challenge was already claimed |
| `replay-store-unavailable` | Atomic replay state unavailable |
| `budget-exhausted` | Stateful budget cannot be claimed |
| `budget-store-unavailable` | Budget state unavailable |
| `channel-policy-failed` | Peer observation does not satisfy local policy |
| `application-policy-failed` | Verified action violates a local restriction |
| `receipt-store-unavailable` | Receipt persistence policy cannot be met |
| `execution-failed` | Authorized command failed during execution |

Reason codes and diagnostic class are normative corpus fields.

#### Reserved V1 codes

The following codes remain allocated in the portable enum but are not emitted
by a validly decoded V1 proof:

| Code | Reason reserved |
|---|---|
| `ambiguous-terminal-grant` | Action envelopes carry one explicit terminal grant, so ambiguity is rejected as malformed before authority evaluation |
| `authorization-plan-invalid` | The canonical decoder and model constructors validate plan shape and limits; invalid shapes are `malformed-proof` or `resource-limit-exceeded` before composition |
| `reference-cycle` | V1 grant identifiers are content hashes of statements containing their parent identifiers; a constructible cycle cannot pass content-address validation, so ordinary broken graphs produce `missing-reference` or `digest-mismatch` |

Reserved codes have no corpus vector and MUST NOT be emitted by a conforming V1
portable verifier.

## Do not collapse protocol and provider failures

The following events are different and should remain different in logs,
metrics, receipts, and user interfaces:

1. **Denied:** the action never becomes executable.
2. **Indeterminate:** the action never becomes executable, but new trusted
   facts may make a later verification decidable.
3. **Known provider failure before effect:** the profile knows the effect did
   not happen and applies its explicit release or recovery rule.
4. **Known provider failure after effect:** the effect happened even though a
   later step failed; the runtime records the observed effect.
5. **Provider outcome unknown:** the provider may have applied the effect but
   the acknowledgement was lost. The runtime retains uncertainty and blocks a
   blind retry until reconciliation.

A network timeout is therefore not permission to submit the action again.
Likewise, a valid signature is not permission to bypass a denial. The closed
profile owns the meaning of provider outcomes and the exact operation needed
to reconcile them.

## First-failure ordering

Auths V1 uses deterministic first-failure ordering so implementations and
receipts agree on one primary stage and code. That ordering is useful for
portable tests and operator playbooks. It is not a claim that verification
reveals no timing, cache, power, or other side channel.

For diagnostics, preserve the stable code, stage, commitments, and safe
response. Avoid logging proof bytes, detached attachments, credentials, or
sensitive disclosed receipt fields.

## Generated product result reference

### Product errors and safe responses

Source: [`product/errors/v1/registry.json`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/product/errors/v1/registry.json) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

| Code | Family | Effect state | Recommended response |
| --- | --- | --- | --- |
| `core.invalid-configuration` | configuration | not-applied | `correct-configuration` |
| `core.unsupported-abi` | runtime | not-applied | `install-compatible-runtime` |
| `core.unsupported-semantic-subject` | runtime | not-applied | `install-compatible-runtime` |
| `core.malformed-input` | input | not-applied | `correct-input` |
| `core.native-runtime-unavailable` | runtime | not-applied | `retry-execution` |
| `core.forged-execution-reference` | state | not-applied | `correct-input` |
| `core.runtime-conflict` | state | not-applied | `satisfy-condition` |
| `core.runtime-unavailable` | runtime | not-applied | `retry-execution` |
| `core.runtime-cancelled` | state | not-applied | `retry-execution` |
| `core.outcome-unknown` | provider | possible | `resume-and-reconcile` |
| `core.observation-pending` | provider | possible | `resume-and-reconcile` |
| `core.observation-inconclusive` | provider | possible | `resume-and-reconcile` |
| `core.workflow-terminal` | state | not-applied | `inspect-receipt` |
| `core.internal-invariant` | internal | not-applied | `contact-support` |
| `mcp.invalid-handler-output` | profile | possible | `resume-and-reconcile` |
| `mcp.handler-failed` | provider | possible | `resume-and-reconcile` |
| `mcp.handler-timeout` | provider | possible | `resume-and-reconcile` |
| `mcp.cancelled-before-entry` | profile | not-applied | `retry-execution` |
| `mcp.reservation-conflict` | state | not-applied | `satisfy-condition` |
| `mcp.replay` | state | not-applied | `inspect-receipt` |
| `mcp.receipt-persist-failed` | state | applied | `contact-support` |
| `mcp.reconciliation-pending` | provider | possible | `resume-and-reconcile` |
| `plan.member-interrupted` | provider | possible | `resume-and-reconcile` |
| `plan.member-failed-before-entry` | profile | not-applied | `satisfy-condition` |
| `plan.resume-reference-invalid` | state | not-applied | `correct-input` |
| `plan.reconciliation-pending` | provider | possible | `resume-and-reconcile` |
| `plan.action-substituted` | input | not-applied | `correct-input` |
| `custody.denied` | provider | not-applied | `satisfy-condition` |
| `custody.cancelled` | provider | not-applied | `satisfy-condition` |
| `custody.throttled` | provider | not-applied | `satisfy-condition` |
| `custody.unavailable` | provider | not-applied | `satisfy-condition` |
| `custody.revoked-key` | provider | not-applied | `correct-configuration` |
| `custody.disabled-key` | provider | not-applied | `satisfy-condition` |
| `custody.provider-unknown` | provider | not-applied | `contact-support` |
| `custody.invalid-provider-response` | provider | not-applied | `contact-support` |
| `custody.request-mismatch` | input | not-applied | `contact-support` |
| `custody.principal-mismatch` | input | not-applied | `contact-support` |
| `custody.descriptor-mismatch` | input | not-applied | `contact-support` |
| `custody.key-version-mismatch` | input | not-applied | `contact-support` |
| `custody.transaction-mismatch` | input | not-applied | `contact-support` |
| `custody.malformed-signature` | input | not-applied | `contact-support` |
| `custody.non-canonical-signature` | input | not-applied | `contact-support` |
| `custody.signature-verification-failed` | input | not-applied | `contact-support` |
| `custody.evidence-mismatch` | input | not-applied | `contact-support` |
| `custody.lifecycle-not-permitted` | state | not-applied | `satisfy-condition` |
