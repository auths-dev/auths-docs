# Evidence, status, assurance, and registries

Auths separates the question “what facts can this verifier establish?” from
the question “does authority cover this action?” This is the boundary behind
the project rule:

> Auths owns authority. Adapters establish bounded facts.

A principal adapter can establish that a particular key controlled a
principal under a particular method. A status method can establish that a
grant was active in a trusted snapshot. An assurance adapter can establish a
parameterized claim about one participant. None of them may produce an
authorized result, choose a trust anchor, widen a grant, or execute an effect.

## Evidence is input, not trust

Evidence objects are bounded, content-addressed values selected by an exact
evidence type. A control binding connects a signed statement to the evidence
its principal adapter is expected to consume.

For a successfully verified statement, the evidence identifiers in the
binding must equal the identifiers the adapter reports as consumed. This is an
important fail-closed rule:

- missing required evidence cannot be silently ignored;
- extra evidence cannot influence an adapter through an undeclared side
  channel;
- an adapter cannot claim it consumed evidence absent from the signed binding;
- successful resolution does not itself make evidence trustworthy.

Fetching a DID document, certificate chain, KERI checkpoint, WebAuthn
registration, or HSM attestation record is an outer acquisition concern. The
pure verifier receives bounded evidence and immutable local context, then
revalidates their exact relationship.

## Status answers narrow lifecycle questions

Principal and grant status are separate signed fact families. Each statement
binds an exact method, subject, issuer, sequence, and validity boundary. The
trusted verifier snapshot—not the proof—selects accepted issuers and minimum
sequence floors.

Selection is deterministic. A later accepted sequence supersedes an earlier
one, and revocation dominates active status at the same sequence. A rollback,
wrong method, untrusted issuer, stale statement, missing statement, and
authenticated revocation remain different outcomes.

Do not treat these facts as synonyms:

| Fact | What it can establish | What it cannot establish by itself |
| --- | --- | --- |
| Current control | The controller state was observed within a trusted freshness window | That the same key controlled the principal at an earlier signing time |
| Historical control | A key was accepted during a particular historical interval | That a particular statement existed during that interval |
| Statement existence | Exact signing bytes were observed at a particular time | Current controller state |
| Revocation check | A trusted status source was checked at a stated observation time | Authority for an action |
| Grant status | A particular grant or ancestor is active or revoked | Principal control or signature validity |

This distinction prevents a removed historical key from creating a new grant
and backdating it into a period when that key used to be valid.

## Assurance belongs to participants and parameters

Assurance is not one global strength score. Every assurance report names the
participant, its role in the chain, the adapter and version, evidence digests,
claim parameters, observation time, and provenance.

A policy selects both a role and a quantifier:

- `Any` means at least one participant with that role must satisfy the exact
  requirement.
- `Every` means every participant with that role must satisfy it.

Roles include roots, intermediates, actors, and external issuers. Strong
evidence for the actor cannot repair weak or missing evidence for a required
root. Parameters matter too: a hardware-attestation claim for one protection
profile does not satisfy a requirement for another merely because the claim
names look similar.

V1 registers no implicit assurance hierarchy. One claim implies another only
when an exact implication handler is accepted and installed. An adapter cannot
declare its own output “high assurance” and thereby satisfy an unrelated
policy.

## Registries make extension exact

The verifier uses immutable registries for principal methods, signature
suites, status methods, resource matchers, profile policy, budget algebra,
critical extensions, assurance claims, and assurance implications.

Each executable entry has:

- an exact identifier;
- immutable decision-affecting configuration;
- a configuration commitment;
- a conservative maximum work charge reserved before invocation; and
- typed, bounded behavior.

The trusted context lists the entries it accepts and binds the expected
registry manifest and exact executable verifier configuration. A different
manifest or configuration is a denial before pluggable verification. A
required accepted identifier without an installed exact handler is
indeterminate. An unaccepted signed critical extension is denied. There is no
algorithm inference, fallback, or version negotiation.

```mermaid
flowchart LR
  U["Untrusted proof evidence"] --> B["Exact signed control binding"]
  L["Verifier-local context"] --> A["Bounded adapter"]
  B --> A
  A --> F["Key material + consumed evidence + assurance facts"]
  F --> V["Sealed authority verifier"]
  T["Trust anchors + status policy + accepted registries"] --> V
  V --> D["Authorized / Denied / Indeterminate"]
```

The adapter arrow ends at facts. Only the sealed verifier combines those facts
with trust anchors, authority, plans, action binding, and local policy.

## Generated registry and assurance reference

### Pinned registry specification

Source: [`core/spec/v1/registry.md`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/core/spec/v1/registry.md) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

### Auths V1 Initial Registries

All lookups are exact. Unknown identifiers return `Indeterminate` when a
required capability is unavailable or `Denied` when an unknown critical field
or contradictory identifier appears. No parser, adapter, or algorithm
fallback is permitted.

The complete executable target-V1 set is bound by the pinned manifest
`33` repeated 32 times. A context carrying any other manifest is denied before
pluggable verification. Every implementation declares a conservative maximum
work cost that is reserved before invocation.

#### Pure semantic registries

| Kind | Target V1 ID | Required behavior |
|---|---|---|
| Resource matcher | `uri-namespace-v1` | Exact URI namespace boundary matching |
| Profile policy | `exact-v1` | Effect-free acceptance of already validated canonical action facts |
| Budget algebra | `numeric-ceiling-v1` | Exact-algebra attenuation and coverage using unsigned `<=` |
| Critical extension | `exact-marker-v1` | Requires the exact byte string `h'01'` and otherwise changes no authority |
| Principal status | `auths-principal-status-v1` | Trusted issuer, method, floor, freshness, and revoked-dominant latest selection |
| Grant status | `auths-grant-status-v1` | Same selection rules as principal status |

Critical-extension, assurance-claim, and assurance-implication lookups are
also exact executable lookups. An identifier listed by the context without an
installed handler is indeterminate; an unaccepted signed critical extension is
denied. There is no fallback or version negotiation.

#### Principal methods

| ID | Evidence ceiling | Mandatory suites |
|---|---:|---|
| `raw-key-v1` | 512 B | Ed25519, P-256 |
| `did-key-v1` | 2 KiB | Ed25519, P-256 |
| `did-keri-v1` | 64 KiB | registered KERI-compatible suites |
| `did-web-bundled-v1` | 32 KiB | Ed25519, P-256 |
| `spiffe-x509-v1` | 32 KiB | certificate-selected registered suite |
| `webauthn-v1` | 16 KiB | P-256 mandatory |
| `hsm-attested-v1` | 32 KiB | attestation-profile selected suite |

#### Signature suites

| ID | Public key | Signature | Rule |
|---|---|---|---|
| `ed25519-v1` | 32-byte compressed point | 64 bytes | RFC 8032 verification of exact preimage |
| `p256-sha256-v1` | 33-byte compressed SEC1 | 64-byte `r || s` | ECDSA/SHA-256, low-S required |

#### Status methods

| ID | Meaning |
|---|---|
| `auths-principal-status-v1` | Signed active/revoked/superseded principal state |
| `auths-grant-status-v1` | Signed active/revoked/superseded grant state |
| `keri-checkpoint-v1` | KERI sequence and witness/transparency checkpoint |
| `x509-status-v1` | Certificate validity and revocation evidence |
| `webauthn-credential-status-v1` | Registered authenticator credential state |
| `local-deny-list-v1` | Verifier-local explicit deny facts |

#### Budget algebras

| ID | Order |
|---|---|
| `numeric-ceiling-v1` | child value must be less than or equal to parent |

#### Composition operators

| ID | Meaning |
|---:|---|
| 0 | `Proof` |
| 1 | `AllOf` |
| 2 | `AnyOf` |
| 3 | `KOfN` |

#### Transports

| ID | Peer observation |
|---|---|
| `memory-v1` | none |
| `iroh-v1` | endpoint and session key |
| `https-v1` | TLS peer and exporter binding |
| `tcp-v1` | endpoint only |
| `unix-v1` | socket and OS peer credentials |
| `file-v1` | envelope and sequence metadata |

#### Profiles

| Profile ID | Version | Operations |
|---|---:|---|
| `auths.mcp` | 1 | MCP tool calls |
| `auths.http` | 1 | canonical HTTP requests |
| `auths.git` | 1 | commit, tag, ref, merge, release |
| `auths.deploy` | 1 | release and infrastructure deployment |
| `auths.supply-chain` | 1 | build, attest, publish, promote |
| `auths.edge` | 1 | device command and firmware activation |

#### Assurance claims

The initial claim registry contains:

- `self-certifying-identifier`;
- `offline-verifiable`;
- `controller-state-current-at`;
- `historical-at`;
- `statement-existence-proven-at`;
- `rotation-aware`;
- `revocation-checked-at`;
- `witness-threshold-met`;
- `pki-chain-validated`;
- `workload-attested`;
- `hardware-attested`;
- `user-verified`;
- `origin-bound`.

Parameterized claims never satisfy unparameterized “high assurance” by name
alone. The assurance registry defines exact implication rules.

#### Critical extensions

`exact-marker-v1` is the initial non-authority-changing executable extension.
Its body is exactly `h'01'`; it exists to exercise exact handler selection,
signed-byte validation, work reservation, and portable interoperability.
Unknown critical extensions are denied. New attenuation or composition
semantics require a protocol review, an executable model, and a new manifest.

#### Assurance implications

No implication rule is initially registered. Claim names never imply one
another. A future implication must have an exact accepted identifier and a
pure executable handler included in a new registry manifest.

### Pinned assurance claims

Documentation-contract revision: `d0e4a53e5e9582e9eaff1cf38e965252c6c79765`.

| Claim | Status | Scope | Limitation |
| --- | --- | --- | --- |
| Approval is bound to exact plan context and cannot authorize substituted plan bytes. | passing | Maintained approval-plan signing requests, responses, and substitution fixtures. | The application remains responsible for approver identity, user experience, and organizational policy. |
| Delegated authority cannot become broader than its parent under the maintained model and adversarial fixtures. | passing | Attenuation relations represented by the maintained formal model and protocol profile. | The claim covers the modelled fields and maintained protocol profile, not arbitrary application-defined semantics. |
| Receipt inspection defaults to opaque or bounded views and requires authority for full disclosure. | passing | Maintained receipt summary and disclosure operations and their public runtime contract. | Deployment retention, access control, and downstream handling remain application responsibilities. |
| Maintained product workflows reach provider adapters only through opaque native-authorized commands. | passing | Maintained execution workflows and their opaque native command and gateway boundary. | Application-owned adapters can still be implemented unsafely outside the maintained boundary. |
| Maintained Rust, TypeScript, and Python scenarios target identical stable semantic outcomes. | passing | The maintained installed-artifact scenarios declared for Rust, TypeScript, and Python. | Scenario parity covers maintained workflows and versions, not every possible application composition. |
| Maintained runtime paths preserve replay, use, budget, and recovery distinctions. | passing | Maintained runtime and installed-SDK workflows for replay, use, budget, reservation, and recovery outcomes. | Production guarantees also depend on the selected durable store and its deployment. |
| Rust owns protocol meaning used by Rust, TypeScript, and Python projections. | passing | The declared protocol and product semantic identities consumed by maintained Rust, TypeScript, and Python surfaces. | The semantic freeze detects declared semantic drift; it is not a proof that every implementation is defect-free. |
| The assessed release builder satisfies the recorded SLSA Build Level 3 requirements. | passing | The assessed GitHub release builder and recorded SLSA 1.2 Build Level 3 controls. | This is a repository-owner delegated build assessment, not an independent security audit or source-correctness proof. |

## Integration checklist

When you add or review an adapter, verify all of the following:

1. Live acquisition is outside the offline kernel.
2. The proof cannot choose its own trust roots or immutable adapter context.
3. Inputs, output facts, byte limits, work limits, and errors are typed and
   bounded.
4. The adapter reports exactly the evidence it consumed.
5. Signature verification remains in the separately selected suite unless the
   method defines an explicit method-derived message.
6. Assurance claims name exact participants, parameters, source, adapter, and
   observation time.
7. Unsupported required behavior is indeterminate rather than inferred.
8. Invalid or contradictory evidence is denied.
9. The implementation cannot construct a verified authority or executable
   command.
