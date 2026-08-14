# Lifecycle

Track when authority is valid, revoked, consumed, replayed, exhausted, or over budget.

## The path at a glance

1. Author exact authority
2. Commit canonical bytes
3. Attenuate child
4. Consume use or budget
5. Expire, revoke, or exhaust

Text equivalent: Authority is authored for exact canonical bytes, committed, optionally attenuated into a child, consumed under durable state, and eventually expires, is revoked, or becomes exhausted.

## What remains true

- A child is a subset of its parent under every critical extension.
- Use and budget state are durable and atomic with reservation.
- Expired, revoked, or exhausted authority cannot be revived by transport or approval.

## Failure branches

| Trigger | Result | Safe response |
|---|---|---|
| A child adds an action or use | Widening rejected | Create the child from a valid subset of the parent. |
| Authority expires before reservation | Denied | Request fresh authority for current intent. |
| Revocation state cannot be checked | Indeterminate | Restore lifecycle state; do not assume the grant remains valid. |

## Use this when

You need delegation, one-time use, budget, expiry, revocation, or critical-extension behavior.

## Do not use this when

You only need to authenticate a signer or send public identity material.

## Continue from here

- [Delegate to an agent](/get-started/paths/agent) — Give an agent one narrow tool without placing a broad credential in its process.
- [Authority](/authority) — Create, delegate, execute, resume, and verify exact authority with progressively deeper controls.

_Page identity: auths.page.authority.lifecycle/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

