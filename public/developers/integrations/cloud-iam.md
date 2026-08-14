# Cloud IAM

Acquire short-lived cloud credentials only inside a closed gateway after Auths authorization.

## Ownership boundary

Cloud IAM and the provider account remains authoritative for its domain. Auths owns only the portable bounded authority and native execution or verification semantics at the composition boundary.

## Data flow

A sealed provider-independent command mapped to one least-privilege cloud operation is parsed into an explicit typed input. Auths commits only what its decision or command needs, then returns a stable outcome and bounded evidence.

## Secrets

Private identity keys, OAuth tokens, policy data, cloud credentials, transport secrets, and provider credentials remain behind their existing ports. They are never copied into Auths authority.

## State

Each adjacent system retains its native lifecycle. Auths stores only uses, budgets, replay, plan, execution, recovery, and receipt state for protected effects.

## Failure ownership

Malformed input, stale evidence, adapter uncertainty, authority mismatch, replay, and provider ambiguity remain separate closed outcomes with one named owner.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Limitations

Cloud IAM remains necessary for provider access; Auths adds portable exact authority, lifecycle, recovery, and receipts rather than replacing the cloud control plane.

_Page identity: auths.page.integrations.cloud/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

