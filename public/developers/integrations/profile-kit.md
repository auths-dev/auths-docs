# Profile kit

Build an application-owned profile for actions, resources, commands, budgets, and safe receipt fields.

## Ownership boundary

The application domain team remains authoritative for its domain. Auths owns only the portable bounded authority and native execution or verification semantics at the composition boundary.

## Data flow

Bounded canonical domain inputs and explicit provider-independent command mappings is parsed into an explicit typed input. Auths commits only what its decision or command needs, then returns a stable outcome and bounded evidence.

## Secrets

Private identity keys, OAuth tokens, policy data, cloud credentials, transport secrets, and provider credentials remain behind their existing ports. They are never copied into Auths authority.

## State

Each adjacent system retains its native lifecycle. Auths stores only uses, budgets, replay, plan, execution, recovery, and receipt state for protected effects.

## Failure ownership

Malformed input, stale evidence, adapter uncertainty, authority mismatch, replay, and provider ambiguity remain separate closed outcomes with one named owner.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Limitations

Profile kit does not own identity adapters, transports, stores, custody, approval vendors, or provider credentials.

_Page identity: auths.page.integrations.profile-kit/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

