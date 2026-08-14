# Protect one local effect

Create, execute, and verify one bounded application action in process.

## Outcome

One caller can perform one exact route-shaped action once. Replaying it or changing its bytes fails closed.

## Build

Tested scenario: `auths.scenario.rest-effect/1`.

## What Auths proved

The actor held authority for the committed action and the closed gateway returned a bounded outcome. Transport success alone proved nothing.

## Failure path

Run the same action again to receive a replay denial, then change one application byte to receive a commitment mismatch.

_Page identity: auths.page.start.local/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

