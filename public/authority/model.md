# Authority model

Understand proof-carrying, bounded authority before choosing advanced controls.

## The path at a glance

1. Actor + exact action
2. Create authority
3. Delegate narrower
4. Execute through gateway
5. Verify receipt

Text equivalent: An actor describes an exact action, creates bounded authority, optionally delegates a narrower child, executes through a closed gateway, and verifies the resulting receipt.

## What remains true

- Authority names the exact action and actor bounds.
- Delegation cannot add actions, time, uses, budget, or depth.
- Verification returns inert evidence and cannot perform the effect.

## Failure branches

| Trigger | Result | Safe response |
|---|---|---|
| Action bytes change | Commitment mismatch | Create authority for the intended bytes; do not reinterpret the old grant. |
| The same use is replayed | Denied | Create a new authorized operation only if the business intent is genuinely new. |
| Required trust evidence is unavailable | Indeterminate | Restore the missing evidence before making a decision. |

## Use this when

You need the complete product model before choosing an SDK or deployment.

## Do not use this when

You only need an exact signature or endpoint field; open the generated reference instead.

## Continue from here

- [Protect an application effect](/get-started/paths/application) — Protect a REST handler, job, or application function with one-use authority.
- [SDK reference](/reference/sdk) — Switch Rust, TypeScript, and Python while remaining on the same Auths operation.

_Page identity: auths.page.concepts.tour/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

