# Receipts and disclosure

Verify outcome evidence while revealing only what the viewer is authorized to inspect.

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

## Closed runtime outcomes

- `completed`
- `denied`
- `indeterminate`
- `not-found`
- `recoverable`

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

- [Verify without executing](/get-started/paths/verification) — Check authority or a receipt locally without provider access or lifecycle mutation.
- [Assurance](/assurance) — Claims linked to bounded evidence and limitations.

_Page identity: auths.page.authority.receipts-disclosure/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

