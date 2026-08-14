# Outcomes and errors

Handle the complete closed outcome and error surface without collapsing uncertainty into exceptions or booleans.

## Orientation

Parse errors, denials, indeterminate lifecycle results, provider failures, provider-unknown outcomes, and terminal successes mean different things. SDKs use typed results; the Runtime API uses closed response schemas.

## Generated contract anchor

Generated endpoint: `auths.endpoint.executions/1`.

## Use this surface

Switch exhaustively on the generated union. Retry only transport failures known to precede reservation; Resume an existing reference after reservation; reconcile provider unknown; treat unknown future variants as closed.

## Source at release

Outcome identities and shapes are generated from the release Runtime contract and SDK declarations.

_Page identity: auths.page.developers.errors/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

