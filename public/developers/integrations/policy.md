# Policy

Use Cedar, OPA, or relationship-based authorization as explicit policy context.

## Ownership boundary

The policy engine and its data owners remains authoritative for its domain. Auths owns only the portable bounded authority and native execution or verification semantics at the composition boundary.

## Data flow

A bounded decision, policy identity, relevant context commitment, and observation time is parsed into an explicit typed input. Auths commits only what its decision or command needs, then returns a stable outcome and bounded evidence.

## Secrets

Private identity keys, OAuth tokens, policy data, cloud credentials, transport secrets, and provider credentials remain behind their existing ports. They are never copied into Auths authority.

## State

Each adjacent system retains its native lifecycle. Auths stores only uses, budgets, replay, plan, execution, recovery, and receipt state for protected effects.

## Failure ownership

Malformed input, stale evidence, adapter uncertainty, authority mismatch, replay, and provider ambiguity remain separate closed outcomes with one named owner.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Limitations

Auths does not reimplement the policy language or pretend a policy decision alone authorizes an exact effect.

_Page identity: auths.page.integrations.policy/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

