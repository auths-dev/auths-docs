# Uses and replay

Consume bounded uses atomically and reject exact replay.

## Model

Use state is keyed by stable authority and command commitments. Execution reserves a use before reaching the provider and commits or recovers that reservation according to the journaled outcome.

## What remains true

Concurrent requests cannot both consume the same final use. A transport retry does not create fresh semantic authority.

## Where it fails closed

Exact replay, exhausted use count, reservation conflict, unavailable state, and uncertain prior execution cannot fall through to the provider.

## Continue

Use Resume for an existing execution reference; never mint a fresh command to hide uncertainty.

_Page identity: auths.page.authority.lifecycle.replay/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

