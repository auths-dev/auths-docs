# Limits, canonical encoding, and identifiers

In Auths, serialization rules are security rules. Signers, verifiers, language
bindings, receipts, and independent implementations must agree on the exact
bytes and identifiers for the same action. Inputs must also have a known upper
bound before an attacker can make the verifier allocate memory or invoke
expensive adapters.

The tables below project exact current values from the pinned V1 specification;
the surrounding explanation connects those limits to the attacks they bound.

## Canonical bytes prevent alternate meanings

Auths V1 uses a constrained deterministic CBOR profile. It permits
definite-length maps, arrays, text, and byte strings with shortest integer and
length encodings. Maps use ascending integer keys, and set-like arrays use an
explicit canonical order.

The decoder rejects:

- duplicate or out-of-order keys;
- non-minimal integers and lengths;
- indefinite-length values;
- floats and tags;
- invalid UTF-8;
- non-canonical set order;
- unknown critical fields; and
- trailing bytes after the one expected object.

This avoids a dangerous situation in which two byte sequences appear
equivalent to an application but produce different signing or hashing input.
Auths does not assume that semantically similar, byte-distinct application
actions are equivalent. A profile owns the canonical body format for its exact
effect.

## There are two important action digests

An application profile first canonicalizes its body. The action envelope signs
the resulting body digest together with the profile, capability, resource,
actor, audience, challenge, validity, authority, plan, attachments, and other
security fields.

The portable verifier separately hashes the complete deterministic
`canonical-action` input. These digests answer different questions:

- **Canonical body digest:** are these the exact profile-owned effect bytes
  authorized by the action envelope?
- **Portable canonical-action digest:** did implementations receive the same
  complete portable action input, including detached inputs required by the
  protocol boundary?

Do not substitute a JSON hash, request-body hash, transport digest, or
provider idempotency key for either value.

## Signing domains and content identifiers

Every signed preimage begins with the Auths domain, protocol major, registered
object type, profile identity and version, and the length of the deterministic
canonical object. The signing object also binds the principal method,
verification method, and signature suite.

Content identifiers use a separate `AUTHS-ID` domain and a registered
identifier type. A grant ID, action ID, plan ID, evidence ID, status ID,
receipt ID, context digest, and proof digest therefore cannot be exchanged
merely because they are all 32-byte values.

```mermaid
flowchart LR
  O["Validated semantic object"] --> C["Deterministic CBOR"]
  C --> S["AUTHS signing domain + object type"]
  C --> I["AUTHS-ID domain + identifier type"]
  S --> P["Exact signing preimage"]
  I --> D["Typed content identifier"]
```

SHA-256 is fixed for V1 content identifiers and body digests. Ed25519 signs
the full domain-separated preimage. The P-256 suite uses ECDSA with SHA-256,
fixed-width `r || s`, and rejects high-S signatures. SHA-1 is prohibited for
security-bearing identifiers.

## Detached attachments remain bound

The signed action contains descriptors for detached attachments, including
their identifiers, lengths, and policy for required or opaque use. The
portable canonical-action input supplies the actual detached bytes.

The verifier checks correspondence, digest, and length and rejects missing,
duplicated, mismatched, or unconsumed critical attachments. Transporting bytes
out of band does not remove them from the authorization boundary.

## Limits bound bytes, structure, and work

Auths constrains more than the top-level proof size. V1 places limits on input
byte lengths, grants, plan leaves and depth, evidence objects, status
statements, attachments, signatures, permissions, audiences, critical
extensions, registries, trust anchors, and adapter work.

Deployments may lower defaults. Raising a protocol hard maximum requires
protocol review rather than a runtime flag. The verifier reserves conservative
adapter work before invoking a pluggable implementation, so a request cannot
smuggle unbounded computation behind a small evidence envelope.

### Pinned verifier limits

Source: [`core/spec/v1/protocol.md`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/core/spec/v1/protocol.md) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

| Resource | Default | Hard maximum |
|---|---:|---:|
| Bundle bytes | 256 KiB | 8 MiB |
| Canonical-action input bytes | 2 MiB | 16 MiB |
| Trusted-context input bytes | 2 MiB | 16 MiB |
| Grants | 16 | 256 |
| Actions/plan leaves | 16 | 128 |
| Plan depth | 8 | 16 |
| Evidence objects | 32 | 512 |
| One evidence object | 64 KiB | 2 MiB |
| Control bindings | 32 | 512 |
| Principal status statements | 32 | 512 |
| Grant status statements | 32 | 512 |
| Attachments | 32 | 512 |
| Aggregate detached attachment bytes | 1 MiB | 8 MiB |
| Signatures | 64 | 1,024 |
| One signature | 512 B | 4 KiB |
| Permissions | 64 | 1,024 |
| Audiences | 32 | 256 |
| Critical extensions/object | 8 | 32 |
| One critical extension | 16 KiB | 64 KiB |
| Allowed body digests | 32 | 256 |
| Evidence IDs per binding | 8 | 32 |
| Canonical action body | 1 MiB | 8 MiB protocol ceiling and lower profile limit |
| Accepted entries per registry | 64 | 1,024 |
| Trust anchors | 32 | 1,024 |
| Adapter work units | 50,000 | 1,000,000 |

Deployments may lower limits. Raising a hard maximum requires protocol review.

## Parse into valid types

Callers should not carry unchecked strings or generic maps past the boundary.
Canonical decoders and model constructors enforce length, ordering, identifier,
and structural invariants as values are created. Later stages operate on those
validated types instead of repeatedly asking whether an impossible state is
present.

An invalid encoding is a stable verification result, not a panic. A verifier
may report a codec error only when it cannot encode or decode its own canonical
result; malformed untrusted proof input remains part of the ordinary bounded
decision path.

## Identifier reference

### Pinned domain-separation specification

Source: [`core/spec/v1/domain-separation.md`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/core/spec/v1/domain-separation.md) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

### Domain Separation and Identifiers — V1

#### Signing preimage

Every signed preimage is:

```text
UTF8("AUTHS") ||
u16be(protocol_major) ||
u16be(object_type) ||
u16be(profile_id_length) ||
UTF8(profile_id) ||
u16be(profile_version) ||
u64be(canonical_object_length) ||
deterministic_cbor(canonical_object)
```

The canonical signing object contains the unsigned statement and its
`SignatureDescriptor`. This binds the principal method, verification method,
and signature suite.

Object type identifiers are registered:

| ID | Object |
|---:|---|
| 1 | grant |
| 2 | action |
| 3 | principal status |
| 4 | grant status |
| 5 | decision receipt |
| 6 | execution receipt |
| 7 | registry manifest |
| 8 | bridge grant |

Profile-independent objects use an empty profile ID and version zero.

#### Content identifiers

`domain_hash` is:

```text
SHA-256(
  UTF8("AUTHS-ID") ||
  u16be(protocol_major) ||
  u16be(identifier_type) ||
  u64be(canonical_bytes_length) ||
  canonical_bytes
)
```

Identifier type identifiers are fixed:

| ID | Identifier |
|---:|---|
| 1 | grant statement |
| 2 | action envelope |
| 3 | authorization plan |
| 4 | evidence object content |
| 5 | principal-status statement |
| 6 | grant-status statement |
| 7 | decision receipt |
| 8 | execution receipt |
| 9 | public verifier-context projection |
| 10 | registry manifest |

Identifiers:

- `GrantId`: canonical `grant-statement`, excluding signature;
- `ActionId`: canonical `action-envelope`, excluding signature;
- `AuthorizationPlanId`: canonical `authorization-plan`;
- `EvidenceId`: canonical evidence type, media type, and bytes;
- status statement IDs: canonical unsigned status statement;
- attachment digest: raw SHA-256 of exact attachment bytes;
- decision/execution receipt IDs: canonical unsigned receipt;
- context digest: canonical public verifier-context projection;
- canonical body digest: raw SHA-256 of exact profile-canonical body bytes;
- portable canonical action digest: raw SHA-256 of the complete deterministic
  `canonical-action` CBOR input;
- proof digest: raw SHA-256 of exact canonical proof-bundle bytes.

The `proof-ref` is a 32-byte branch identifier generated during authoring and
covered by the action signature. It is not derived from an action containing
the plan ID, avoiding an identifier cycle.

#### Algorithms

V1 content identifiers and body digests use SHA-256. The registry contains no
algorithm field for these identifiers.

Ed25519 signs the full domain-separated preimage.
`p256-sha256-v1` uses ECDSA P-256 with SHA-256 and fixed-width 64-byte
`r || s`; high-S signatures are rejected.

SHA-1 is prohibited for every security-bearing identifier.
