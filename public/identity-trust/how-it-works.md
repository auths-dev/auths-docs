# How identity and trust fit

See the independent boundaries between identity evidence, cryptographic suites, trust policy, transport, and authority.

## The path at a glance

1. Identity material
2. Authentication evidence
3. Application trust resolver
4. Verified signer
5. Separate authority decision

Text equivalent: Bounded identity material becomes authentication evidence, an application-owned resolver evaluates trust, and only then can a separate authority decision consider the verified signer.

## What remains true

- A public key identifies verification material; it does not grant an action.
- Ed25519, P-256, and future suites enter through the same bounded verification port.
- HTTPS, Iroh, queues, and other transports deliver evidence but never authorize effects.

## Failure branches

| Trigger | Result | Safe response |
|---|---|---|
| The suite is unsupported | Rejected | Install or supply an explicit compatible suite implementation. |
| The signer is valid but untrusted | Denied | Change trust policy or use a trusted identity; do not infer trust from signature validity. |
| The resolver is unavailable | Indeterminate | Restore trust evidence and evaluate again without performing an effect. |

## Use this when

You are integrating OIDC, SPIFFE, raw keys, application identities, or another cryptographic suite.

## Do not use this when

You are looking for permission scope; identity alone cannot express the complete effect boundary.

## Continue from here

- [Identity & trust](/identity-trust) — Use keys, identity providers, workload identities, or application resolvers without coupling them to authority.
- [Execute](/authority/execute) — Execute a sealed command through a closed gateway that alone can reach provider credentials.

_Page identity: auths.page.identity-trust.tour/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

