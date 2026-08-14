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

_Page identity: auths.page.adopt.shadow-mode/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

