# Shadow mode

Compare Auths decisions with live traffic without authorizing provider effects.

## Outcome

The team can measure agreement, denial reasons, missing context, and potential blast-radius reduction before cutover.

## Before you begin

Mirror only bounded request inputs and remove secrets. Keep the current production enforcement path authoritative.

## Build the bounded path

Create and verify Auths decisions without passing effect-capable handles to the gateway; record normalized outcomes alongside the current decision.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Success means

Expected requests agree and adversarial mutations are denied with stable reasons.

## Fail closed

Any ambiguity, sensitive-data leakage, or disagreement blocks cutover until ownership and mappings are corrected.

## Continue

Cut over exactly one effect once the observation window and failure criteria are satisfied.

_Page identity: auths.page.adopt.shadow-mode/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

