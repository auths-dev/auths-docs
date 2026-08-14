# Configure provider gateways

Acquire provider credentials only after authorization and durable reservation.

## Only opaque verified commands cross the boundary

The adapter receives an SDK-minted command and bounded execution context. It never accepts caller-constructed authorization flags. It reports applied, not applied, or possible outcomes without guessing.

_Page identity: auths.page.operations.gateways/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

