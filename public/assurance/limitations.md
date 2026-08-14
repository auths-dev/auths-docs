# Limitations

Read the boundaries that Auths evidence deliberately does not claim to cross.

## What the claim says

Auths evidence does not certify production availability, every adapter, every cloud, every application profile, business intent, compliance, or universal correctness.

## Release evidence

Claim: `auths.claim.native-semantic-owner/1` · status `passing`

Rust owns protocol meaning used by Rust, TypeScript, and Python projections.

Evidence: `release/semantic-freeze.json`

SHA-256: `75e787e3f1412e63301761ae3503339b493e1f5fdb2441fede9599a6a9da89a3`

Reproduce:

- `cargo xtask semantic-freeze`

Scope: The declared protocol and product semantic identities consumed by maintained Rust, TypeScript, and Python surfaces.

Limitation: The semantic freeze detects declared semantic drift; it is not a proof that every implementation is defect-free.

## What remains true

Claims remain useful only when their release, checksum, scope, and limitation are carried together.

## What would weaken or withdraw it

Marketing language, stale screenshots, demo success, or an unpinned docs build cannot upgrade or broaden a claim.

## Continue

Use the open production and field-lab evidence as inputs, then perform deployment-specific threat modelling and external review.

_Page identity: auths.page.assurance.limitations/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

