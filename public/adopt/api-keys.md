# Move beyond ambient API keys

Keep provider keys inside the gateway and give callers exact authority instead.

## Do not send the provider key to the caller

Wrap the existing provider client in a closed gateway. The caller presents bounded authority and an exact command; the gateway acquires the key only after native authorization and durable reservation.

_Page identity: auths.page.adopt.api-keys/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

