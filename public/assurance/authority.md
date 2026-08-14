# Authority

Inspect attenuation and approval-binding evidence for bounded authority.

## What the claim says

The maintained model and fixtures assert that delegated authority cannot become broader than its parent across declared fields.

## Release evidence

Claim: `auths.claim.attenuation/1` · status `passing`

Delegated authority cannot become broader than its parent under the maintained model and adversarial fixtures.

Evidence: `formal/qualification.lean`

SHA-256: `fb1fd17d377194e96f98313412052f82fbb43cb594b12eb6a9fa0e0dce3ce70c`

Reproduce:

- `cargo xtask formal`

Scope: Attenuation relations represented by the maintained formal model and protocol profile.

Limitation: The claim covers the modelled fields and maintained protocol profile, not arbitrary application-defined semantics.

## What remains true

Action, resource, time, uses, budget, audience, depth, and modelled critical extensions must preserve their narrowing relation.

## What would weaken or withdraw it

A new unmodelled field, accepted incomparable child, formal drift, or differential mismatch narrows the scope or withdraws passing status.

## Continue

Review adversarial approval and delegation evidence alongside application-profile tests.

_Page identity: auths.page.assurance.authority/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

