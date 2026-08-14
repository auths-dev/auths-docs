# Supply chain

Inspect the recorded SLSA builder assessment without mistaking it for an independent audit.

## What the claim says

The assessment covers the declared GitHub release builder and recorded SLSA 1.2 Build Level 3 controls.

## Release evidence

Claim: `auths.claim.supply-chain/1` · status `passing`

The assessed release builder satisfies the recorded SLSA Build Level 3 requirements.

Evidence: `release/slsa-build-level-3-assessment.json`

SHA-256: `49d5a096915d49058c8c66f29c5c7f59181caa0783d4724322068de6c5c3f6bf`

Reproduce:

- `cargo test -p xtask release_control::tests::checked_in_slsa_assessment_matches_builder_bytes`

Scope: The assessed GitHub release builder and recorded SLSA 1.2 Build Level 3 controls.

Limitation: This is a repository-owner delegated build assessment, not an independent security audit or source-correctness proof.

## What remains true

Builder bytes, provenance subjects, workflow identity, and release artifacts must match their checksummed assessment.

## What would weaken or withdraw it

A changed builder, missing provenance, unverified subject, or stale assessment withdraws passing status.

## Continue

Verify promotion evidence and obtain independent review appropriate to the deployment's consequence.

_Page identity: auths.page.assurance.supply-chain/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

