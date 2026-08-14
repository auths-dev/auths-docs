# Policy engines

Use a Cedar, OPA, or relationship decision as explicit context without duplicating the policy engine.

## Ownership boundary

The policy engine and its data model continues to own its existing decision. Auths owns only the bounded authority and execution evidence added at the effect boundary.

## Data flow

The decision and policy snapshot committed into trusted context becomes an explicit input to Auths. The application creates or selects narrow authority, executes through the protected boundary, and retains the resulting receipt.

## Secrets

Keep existing provider and identity credentials in their current custody boundary. Auths artifacts carry commitments and public verification material, never ambient provider credentials.

## State

The existing system remains authoritative for its records. Auths state tracks uses, budgets, lifecycle, reservations, recovery, and receipts for the protected effect.

## Failure ownership

A valid existing credential or approval is not sufficient by itself. Missing, expired, replayed, widened, or mismatched Auths authority fails before the provider is reached.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Limitations

This composition does not replace the adjacent system or silently translate all of its policy. Begin with one effect whose inputs and failure behavior can be stated exactly.

_Page identity: auths.page.adopt.policy-engines/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

