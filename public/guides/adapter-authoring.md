# Add an integration at the narrowest honest boundary

Auths owns authority. Adapters establish bounded facts or perform a narrowly
defined mechanism. That rule lets teams swap identity methods, signature
suites, transports, stores, signers, and providers without letting an adapter
invent an authorized result.

Before writing code, decide whether you need a mechanism adapter or a new
effect profile. A generic callback is not a shortcut around that distinction.

## Classify the extension

| Need | Correct boundary | Adapter must not do |
| --- | --- | --- |
| Resolve an identity document | Resolver or identity-method adapter | Add trust or mint a grant |
| Verify a signature suite | Signature-suite adapter | Choose application permission |
| Sign with KMS/HSM | Signer/custody adapter | Rewrite the signing request |
| Coordinate replay/budget state | Atomic reservation store | Treat a conflict as exact replay |
| Carry identity or proof bytes | Bounded transport | Convert delivery into authorization |
| Call an effect provider | Qualified profile gateway | Accept arbitrary provider commands |

If the integration defines canonical action meaning, provider request
construction, credential scope, outcome classification, reconciliation, or
receipt claims, it belongs to a domain-specific profile. Build that vertical
first. Do not place unrelated providers behind one operation tag and a bag of
optional fields.

## Keep parsing and authority separate

An identity adapter parses and validates its own bounded evidence, then returns
facts under an exact method and version. A signature-suite adapter verifies the
exact Rust-produced signing preimage. A resolver returns bounded bytes plus
provenance, fetch time, expiry, and version.

None may return `authorized`, create `VerifiedAction`, or reinterpret profile
semantics. Unknown versions and unsupported features fail closed rather than
fall back to a similarly named implementation.

## Respect I/O and trust boundaries

The deterministic verifier performs no live acquisition. Network, filesystem,
environment, and credential I/O happen in outer adapters. Feed their bounded
results into a trusted-context snapshot and bind the executable adapter
configuration exactly.

Resolver adapters should deny private-network access by default, cap redirects
and response bytes, honor cancellation and timeouts, and report freshness.
Signer adapters should enforce request expiry, object kind, principal
descriptor, request identity, and transaction digest without exporting private
keys.

## Prove the contract you claim

Use the public testkit functions for the adapter kind. TypeScript exposes
conformance entry points such as `certifySigner`, `certifyAtomicStore`,
`certifyByteTransport`, and `certifyMcpProvider`; Python exposes their idiomatic
counterparts. Reference pages should generate their exact current signatures
from installed artifacts.

Conformance should include:

- maximum-size and boundary-plus-one inputs;
- malformed and unsupported versions;
- cancellation and timeout behavior;
- deterministic identity and metadata;
- exact request/response binding;
- concurrency and compare-and-set conflicts for stores;
- provider denial before credential acquisition;
- ambiguous outcome and reconciliation behavior for gateways; and
- redaction of secrets and unbounded remote messages.

Passing a generic contract does not qualify a new effect profile. Profile
qualification also requires Rust-owned semantics, fixtures, mutation tests,
TypeScript/Python parity, provider-request equality, crash tests, receipts, and
an honest demo.

## Publish support metadata

An adapter should state its implementation identity and version, contract kind
and version, supported runtimes, support owner, and narrowly worded security
claims. Separate what Auths tests from what the adapter operator must guarantee.

Do not call an adapter “supported,” “qualified,” or “production ready” merely
because it implements the interface. Those labels require matching executable
evidence and release policy.

## Failure and retry rules

Adapters return typed, bounded failures. They must not silently retry custody,
approval, store, or provider operations. The outer application decides whether
retry is safe from the recorded effect state.

An unavailable fact can make proof verification indeterminate. Invalid
supplied evidence makes it denied. Neither result can enter a provider.

## Continue

- [Authenticate identity](/guides/authenticate-identity)
- [Execute through a closed profile](/guides/execute-exact-action)
- [Production integration](/guides/production-integration)
- [Principal adapter reference](/reference/principal-adapters)
