# Execution lifecycle

Choose retry, resume, reconcile, or stop from the durable execution phase.

## The path at a glance

1. Parse + verify
2. Authorize
3. Reserve durably
4. Enter closed gateway
5. Complete or preserve recovery

Text equivalent: The runtime parses and verifies untrusted input, authorizes it, reserves replay and budget state, enters the closed gateway, then records completion or preserves a recoverable execution identity.

## What remains true

- No effect-capable command exists before native authorization and durable reservation.
- A provider timeout after submission is not silently converted to failure or success.
- Resume continues the same execution identity; retry creates unsafe ambiguity.

## Closed runtime outcomes

- `completed`
- `denied`
- `indeterminate`
- `not-found`
- `recoverable`

## Failure branches

| Trigger | Result | Safe response |
|---|---|---|
| Verification or policy denies | Denied | Do not enter the provider gateway. |
| State reservation fails | Unavailable | Perform no effect and retry only after state is healthy. |
| Provider acceptance is unknown | Recoverable or provider-unknown | Observe and reconcile before resuming the same execution. |

## Use this when

You operate a remote effect, durable replay state, provider gateway, or recovery workflow.

## Do not use this when

You are performing effect-free offline verification.

## Continue from here

- [Deploy the runtime](/get-started/paths/runtime) — Deploy the open runtime for durable reservations, recovery, and closed provider gateways.
- [Production operations](/operations) — Deploy and operate the open Auths runtime with durable state, hardened custody, closed gateways, and verifiable recovery.

_Page identity: auths.page.operations.execution-lifecycle/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

