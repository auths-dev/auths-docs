# Adversarial

Inspect substitution, widening, replay, mutation, and fail-closed evidence.

## What the claim says

Adversarial fixtures try to change approved bytes, order, members, authority constraints, trust inputs, and lifecycle state.

## Release evidence

Claim: `auths.claim.approval-binding/1` · status `passing`

Approval is bound to exact plan context and cannot authorize substituted plan bytes.

Evidence: `bindings/recipes/experience-evidence.json`

SHA-256: `a8ba8a06a3979d62bab446f1bc2469e328e98e485a344a8a36d07ee0f2013331`

Reproduce:

- `cargo xtask sdk-experience`

Scope: Maintained approval-plan signing requests, responses, and substitution fixtures.

Limitation: The application remains responsible for approver identity, user experience, and organizational policy.

## What remains true

Every maintained language and runtime path must reject the same prohibited mutation before an unintended provider effect.

## What would weaken or withdraw it

Untested application profiles, adapters, external approval identity, or provider behavior remain outside the fixture claim.

## Continue

Keep application-specific negative fixtures beside each profile and gateway.

_Page identity: auths.page.assurance.adversarial/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

