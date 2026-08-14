# Create

Create one bounded authority artifact from parsed application intent.

## Outcome

An issuer grants one subject the smallest useful action, resource, validity window, use count, budget, audience, and delegation depth.

## Before you begin

Start with parsed application inputs, an explicit profile, and the trust, state, custody, or provider ports required by this operation. Do not construct semantic wire objects by hand.

## Build the bounded path

Select a profile action, parse its resource and input, set explicit bounds, author through the native operation, and sign using the configured custody port.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Success means

The resulting artifact is canonical, portable, and accepted identically by Rust, TypeScript, and Python for the permitted request.

## Fail closed

Missing bounds, invalid profile input, unsupported critical extensions, wrong audience, or altered bytes cannot be repaired during verification.

## Continue

Execute it directly, or delegate a narrower child without changing the model.

_Page identity: auths.page.authority.create/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

