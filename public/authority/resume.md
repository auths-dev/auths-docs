# Resume

Continue an existing execution from its opaque reference without repeating a possibly completed effect.

## Outcome

The runtime recovers the journaled reservation and either returns the known terminal outcome or reconciles the same provider operation.

## Before you begin

Start with parsed application inputs, an explicit profile, and the trust, state, custody, or provider ports required by this operation. Do not construct semantic wire objects by hand.

## Build the bounded path

Submit the opaque execution reference, load its durable journal, inspect the last committed phase, and invoke only the gateway's idempotent status or reconciliation path permitted for that original command.

## Run the qualified path

Tested scenario: `auths.scenario.recovery/1`.

## Success means

Resume converges on one terminal receipt while preserving original authority, command, context, and idempotency commitments.

## Fail closed

Unknown reference, mismatched caller, corrupted journal, fresh command substitution, blind provider retry, or unreconciled provider uncertainty remains stopped.

## Continue

Define operational reconciliation and escalation for every gateway before enabling production effects.

_Page identity: auths.page.authority.resume/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

