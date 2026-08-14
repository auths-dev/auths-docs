# Formal

Understand where formal attenuation evidence applies and where it does not.

## What the claim says

Lean and translation qualification reason about declared models and refinements; they do not prove every provider, store, network, UI, or deployment behavior.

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

The checked theorem statements, axioms, translations, and source closure must match the selected release.

## What would weaken or withdraw it

Model drift, unreviewed axioms, stale generated translations, or code outside the refinement boundary changes the assurance scope.

## Continue

Pair formal evidence with adversarial, differential, and operational qualification.

_Page identity: auths.page.assurance.formal/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

