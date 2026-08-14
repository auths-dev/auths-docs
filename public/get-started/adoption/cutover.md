# Cut over one effect

Move one effect behind Auths enforcement with a bounded rollback plan.

## Outcome

Callers can no longer reach the provider effect without verified authority and durable reservation.

## Before you begin

Complete shadow mode, provision runtime dependencies, define stop conditions, retain the previous path behind an operator-controlled rollback, and ensure it cannot run concurrently.

## Build the bounded path

Route the selected operation through the Auths gateway, verify terminal receipts, monitor denial and indeterminate outcomes, and exercise resume and reconciliation.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

Success includes correct effects, stable denials, no replay, durable evidence, and a tested recovery path.

## Fail closed

Rollback on unexplained denial, state inconsistency, custody failure, receipt loss, or provider ambiguity; never bypass Auths automatically.

## Continue

Expand to the next effect only after operational ownership and evidence retention are routine.

_Page identity: auths.page.adopt.cutover/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

