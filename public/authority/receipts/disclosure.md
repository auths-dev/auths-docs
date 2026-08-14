# Bounded disclosure

Reveal an opaque, summary, or full receipt view only when disclosure authority permits it.

## The path at a glance

1. Decision receipt
2. Execution receipt
3. Verify integrity
4. Opaque or summary view
5. Authorized full disclosure

Text equivalent: Decision and execution receipts bind evidence, local verification confirms integrity, every viewer can receive only the permitted opaque or summary projection, and sensitive full detail requires explicit disclosure authority.

## What remains true

- A receipt records a decision or outcome; it does not retroactively authorize it.
- Verification is local and effect free.
- Sensitive application details are absent from unauthorized and bounded-summary views.

## Failure branches

| Trigger | Result | Safe response |
|---|---|---|
| Receipt bytes are changed | Verification rejected | Retrieve the original signed receipt from a trusted source. |
| A viewer lacks disclosure authority | Opaque view | Request explicit disclosure authority rather than leaking fields. |
| Signer trust cannot be resolved | Indeterminate | Restore trust evidence before relying on the receipt. |

## Use this when

You need audit evidence, cross-company proof, recovery state, or privacy-preserving inspection.

## Do not use this when

You need to perform an effect; receipt verification is intentionally inert.

## Continue from here

- [Verify without executing](/get-started/paths/verification) — Verify a receipt or signed identity without performing an effect.
- [Assurance](/assurance) — Inspect what Auths claims, the exact evidence behind it, and the limits that remain.

_Page identity: auths.page.authority.receipts-disclosure/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

