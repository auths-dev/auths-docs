# Execution lifecycle

Separate parsing, authorization, durable reservation, provider observation, recovery, and terminal evidence.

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

- [Protect a service effect](/get-started/paths/runtime) — Submit exact authority to the open production Runtime API and preserve recovery state.
- [Production operations](/operations) — Durable state, custody, observability, and recovery.

_Page identity: auths.page.operations.execution-lifecycle/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

