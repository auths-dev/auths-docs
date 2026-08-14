# Recovery and reconciliation

Resume and reconcile interrupted execution without blind provider retry.

## Outcome

An operator can take an opaque execution reference from indeterminate to one evidenced terminal result.

## Before you begin

Require the durable journal, original idempotency mapping, gateway-specific provider lookup, and an operator owner for unreconciled outcomes.

## Build the bounded path

Inspect the recorded phase, call Resume, query provider status only through the gateway, classify the result, commit the terminal journal transition, and issue or recover the matching receipt.

## Run the qualified path

Tested scenario: `auths.scenario.recovery/1`.

## Success means

Recovery converges on the original effect and a verifiable receipt without consuming fresh authority.

## Fail closed

Unknown reference, missing state, provider ambiguity, mismatched result, or evidence loss remains stopped and escalated; never issue a new command automatically.

## Continue

Exercise backup and restore so recovery evidence survives infrastructure loss.

_Page identity: auths.page.operations.recovery/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

