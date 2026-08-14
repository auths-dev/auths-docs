# Authority lifecycle

Follow authority through authoring, attenuation, use, expiry, revocation, and exhaustion.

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

- [Delegate one action to an agent](/get-started/paths/agent) — Give an agent exact authority for one tool without exposing ambient credentials.
- [Authority](/authority) — Create, narrow, execute, recover, and verify exact permission for an application effect.

_Page identity: auths.page.authority.lifecycle/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

