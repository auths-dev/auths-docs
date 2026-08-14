# Semantics

Trace cross-language behavior back to one Rust-owned semantic source.

## What the claim says

The claim covers ownership of protocol meaning across maintained SDK projections, not defect-free code or every application adapter.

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

A declaration change must update semantic identity or version, packaged projections, fixtures, and documentation together.

## What would weaken or withdraw it

Unrecorded semantic drift, language-owned authorization logic, or a fixture disagreement degrades or withdraws the claim.

## Continue

Inspect cross-language evidence and the generated SDK reference for the selected release.

_Page identity: auths.page.assurance.semantics/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

