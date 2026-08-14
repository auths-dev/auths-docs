# Execution

Inspect the native closed-gateway boundary protecting provider effects.

## What the claim says

Maintained workflows acquire provider access only through opaque native-authorized commands after required checks and state transitions.

## Release evidence

Claim: `auths.claim.closed-gateway/1` · status `passing`

Maintained product workflows reach provider adapters only through opaque native-authorized commands.

Evidence: `release/semantic-freeze.json`

SHA-256: `75e787e3f1412e63301761ae3503339b493e1f5fdb2441fede9599a6a9da89a3`

Reproduce:

- `cargo xtask product-waist-conformance`

Scope: Maintained execution workflows and their opaque native command and gateway boundary.

Limitation: Application-owned adapters can still be implemented unsafely outside the maintained boundary.

## What remains true

Transport, authentication, approval, signatures, or application objects cannot mint the effect-capable handle.

## What would weaken or withdraw it

An unsafe application-owned adapter, direct provider route, handle forgery, missing reservation, or semantic bypass lies outside or invalidates the claim.

## Continue

Use Operations to qualify the selected durable store, custody, and provider gateway deployment.

_Page identity: auths.page.assurance.execution/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

