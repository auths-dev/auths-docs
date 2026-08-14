# Configure durable state

Preserve replay, use, budget, recovery, and receipt invariants across restarts.

## Reservations must be atomic and durable

Do not split replay, budget, use, execution, and receipt state across stores that cannot preserve their transaction boundary. A restart must never make a consumed effect appear unused.

_Page identity: auths.page.operations.state/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

