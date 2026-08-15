# Principal adapters

A principal adapter answers a narrow question: does the supplied bounded
evidence establish control of this principal, for this verification method and
purpose, under immutable verifier-local configuration?

It does not answer what the principal may do. Signature validity, identity
resolution, channel authentication, status evidence, and assurance claims are
inputs to authorization—not substitutes for it.

## The common boundary

Every principal method receives the exact principal, verification method,
control purpose, signature suite, signing preimage, asserted time, bounded
evidence, and method-specific immutable context. It returns suite-specific
verification material, exact consumed evidence identifiers, and bounded
assurance claims—or a typed failure.

The selected signature suite verifies the Auths statement separately. A method
can provide an explicit method-derived signature message when its protocol
requires one, as WebAuthn does, but that message must still cryptographically
commit to the exact Auths signing preimage.

Live acquisition stays outside the pure method:

- DNS and HTTPS retrieval for `did:web`;
- KERI witness or checkpoint acquisition;
- SPIFFE Workload API and bundle retrieval;
- WebAuthn registration and browser ceremony setup;
- HSM provider APIs and attestation-chain retrieval.

The host turns those observations into bounded evidence and immutable trusted
records. A proof cannot provide its own trust root or weaken those records.

### Pinned principal methods

Source: [`core/spec/v1/registry.md`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/core/spec/v1/registry.md) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

| ID | Evidence ceiling | Mandatory suites |
|---|---:|---|
| `raw-key-v1` | 512 B | Ed25519, P-256 |
| `did-key-v1` | 2 KiB | Ed25519, P-256 |
| `did-keri-v1` | 64 KiB | registered KERI-compatible suites |
| `did-web-bundled-v1` | 32 KiB | Ed25519, P-256 |
| `spiffe-x509-v1` | 32 KiB | certificate-selected registered suite |
| `webauthn-v1` | 16 KiB | P-256 mandatory |
| `hsm-attested-v1` | 32 KiB | attestation-profile selected suite |

### Pinned signature suites

Source: [`core/spec/v1/registry.md`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/core/spec/v1/registry.md) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

| ID | Public key | Signature | Rule |
|---|---|---|---|
| `ed25519-v1` | 32-byte compressed point | 64 bytes | RFC 8032 verification of exact preimage |
| `p256-sha256-v1` | 33-byte compressed SEC1 | 64-byte `r || s` | ECDSA/SHA-256, low-S required |

### Pinned status methods

Source: [`core/spec/v1/registry.md`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/core/spec/v1/registry.md) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

| ID | Meaning |
|---|---|
| `auths-principal-status-v1` | Signed active/revoked/superseded principal state |
| `auths-grant-status-v1` | Signed active/revoked/superseded grant state |
| `keri-checkpoint-v1` | KERI sequence and witness/transparency checkpoint |
| `x509-status-v1` | Certificate validity and revocation evidence |
| `webauthn-credential-status-v1` | Registered authenticator credential state |
| `local-deny-list-v1` | Verifier-local explicit deny facts |

## Self-certifying key methods

### Raw key

`raw-key-v1` encodes a closed Ed25519 or compressed P-256 public-key form and
derives a self-certifying principal. The evidence must reconstruct the exact
principal and require the exact compatible signature suite.

This is the smallest offline method. It can establish a self-certifying
identifier and offline verifiability. It does not provide rotation,
deactivation, historical control, or freshness. Use it only where the host's
policy accepts an effectively irrevocable principal or supplies lifecycle
facts through another explicit mechanism.

### `did:key`

`did-key-v1` provides the same broad security shape through a closed subset of
the `did:key` method. V1 accepts only supported Multikey forms for Ed25519 and
compressed P-256, and it performs no algorithm inference or fallback.

Like raw key, `did:key` is self-certifying and offline verifiable but has no
rotation, deactivation, or historical controller-state mechanism.

## Document and event-history methods

### Bundled `did:web`

`did-web-bundled-v1` verifies a bounded canonical DID document carried with the
proof. Retrieval and verification are deliberately separate. The verifier
must supply an explicit host-controlled trust record binding the principal and
document digest; a self-identifying document is not proof that it came from
the named host.

Current trust records can establish current controller state and a revocation
check within an observation window. Historical pins can establish that a
document was valid during an interval. Establishing that an exact statement
existed during that interval requires a separate exact-statement pin.

The closed document profile rejects remote contexts, embedded methods,
unsupported curves, arbitrary redirects, and unknown root properties. Network
retrieval belongs to a resolver that applies allowlists, DNS/IP controls,
redirect policy, media-type checks, size bounds, and timeouts; that resolver
has no authority-verification API.

### `did:keri`

`did-keri-v1` replays a bounded embedded KERI event log and verifies the
selected establishment key, sequence, thresholds, links, commitments, and
controller signatures for the supported subset.

A valid embedded log establishes only the state present in that log. It cannot
prove that no later rotation exists elsewhere. Applications requiring current
controller state must supply an authenticated checkpoint and require the
corresponding freshness claims. Historical statement existence also requires
separate authenticated observation; it is not inferred from a complete-looking
event log.

## Workload, user, and hardware-backed methods

### SPIFFE X.509-SVID

`spiffe-x509-v1` validates a bounded leaf-first certificate path against a
verifier-selected trust-domain bundle. It enforces the exact SPIFFE URI SAN,
trust-domain relationship, certificate validity at the explicit evaluation
time, client-auth usage, name constraints, and a supported leaf key.

It can establish PKI-chain validation and workload attestation. Current status
claims require a matching verifier-local status observation when policy asks
for one. Workload API access and bundle acquisition remain outside the kernel.

### WebAuthn

`webauthn-v1` binds a WebAuthn assertion challenge to the SHA-256 digest of the
exact Auths signing preimage. Verifier-local registration records constrain the
credential, P-256 key, relying-party ID, origins, required flags, counter
policy, attestation level, and observation window.

The adapter can establish origin binding, user verification when the
authenticator reports it, and hardware attestation only when the local record
establishes a named attestation level. Browser ceremony initiation,
registration, and counter updates remain stateful outer concerns.

### HSM-attested key

`hsm-attested-v1` checks a bounded evidence envelope against an immutable
verifier-local attestation record. That record fixes the key and suite,
attestation profile, provider, protection level, key-handle and device-chain
digests, exportability, and observation window.

Provider APIs and chain acquisition happen outside the kernel. The method can
emit parameterized hardware-attestation and current-control facts only when
the evidence exactly matches the local record and the transaction digest binds
the exact Auths statement.

## How to choose

Choose the smallest method that can establish the facts your trust policy
actually requires:

- For a local or embedded offline verifier where rotation is not required,
  raw key or `did:key` may be sufficient.
- For a web-controlled identity with current or historical document policy,
  use bundled `did:web` with verifier-owned trust records.
- For rotation-aware event history, use `did:keri` and add authenticated
  checkpoints when current state matters.
- For workload identity, use SPIFFE with verifier-owned trust-domain bundles.
- For a user ceremony bound to origin and relying party, use WebAuthn.
- For custody or key-protection assurance, use an HSM-attested method under a
  reviewed provider-specific profile.

Do not select a method by marketing-level strength. Write the exact assurance,
freshness, lifecycle, and historical-state requirements first, then choose an
adapter capable of establishing those facts.

## Fail-closed behavior

An unsupported required method is indeterminate. Malformed, contradictory, or
unauthentic evidence is denied. A missing required external fact is
indeterminate. Authenticated revocation is denied. Suite, principal, or
verification-method disagreement is denied.

No adapter falls back to another method, guesses an algorithm from byte length,
or treats successful retrieval as verified control.
