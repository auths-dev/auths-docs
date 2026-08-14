# Custom and post-quantum suites

Implement a custom or post-quantum suite adapter without changing Auths identity meaning.

## Outcome

An application-owned adapter can supply a new suite behind the stable parser and verifier ports.

## Before you begin

Choose the verification method, suite label, bounded public evidence, and explicit trust inputs. No capability, approval, plan, transport, or provider object is required.

## Build the bounded path

Assign a stable suite identity, define bounded canonical evidence, parse into an opaque suite-owned key, implement exact-byte verification, and add positive plus adversarial differential fixtures.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Success means

The verifier binds the exact method, suite, public material, application bytes, and trusted context and returns the same closed outcome in Rust, TypeScript, and Python.

## Fail closed

Registration collisions, unbounded evidence, ambiguous encoding, implicit fallback, verification-method mismatch, and non-deterministic outcomes block the adapter.

## Continue

Keep identity exchange independent. Add bounded authority only if the verified identity must be permitted to perform an effect.

_Page identity: auths.page.identity-trust.suites.custom/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

