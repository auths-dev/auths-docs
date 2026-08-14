# Test Auths outcomes

Exercise successful, denied, indeterminate, recoverable, and provider-unknown paths deterministically.

## Test the boundary, not only the happy path

Keep fixtures for byte mutation, widening, expiry, revocation, replay, approval substitution, provider uncertainty, resume, and receipt disclosure. Assert that a denied path never reaches the provider.

## Prove safe recovery

Tested scenario: `auths.scenario.recovery/1`.

_Page identity: auths.page.developers.testing/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

