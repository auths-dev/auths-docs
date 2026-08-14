# Cross-language

Compare maintained Rust, TypeScript, and Python outcomes for identical scenarios.

## What the claim says

Parity covers stable semantic operations and qualified installed-artifact scenarios while allowing idiomatic language types and packaging.

## Release evidence

Claim: `auths.claim.cross-language-parity/1` · status `passing`

Maintained Rust, TypeScript, and Python scenarios target identical stable semantic outcomes.

Evidence: `release/docs/scenarios.toml`

SHA-256: `f056e57acb5dbad67ef5ed5076bdee388a82e73b7e6a6af53b82c226ccd552da`

Reproduce:

- `cargo xtask cross-language`

Scope: The maintained installed-artifact scenarios declared for Rust, TypeScript, and Python.

Limitation: Scenario parity covers maintained workflows and versions, not every possible application composition.

## What remains true

The same fixture bytes and trusted context produce the same normalized outcome and commitments.

## What would weaken or withdraw it

A missing wheel, unsupported platform, public API drift, language-specific decision, or differing fixture result degrades the release claim.

## Continue

Run the packaged scenario suite and inspect the SDK parity page.

_Page identity: auths.page.assurance.cross-language/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

