# Execute

Execute a sealed command through a closed gateway that alone can reach provider credentials.

## Outcome

An opaque native authorization handle reaches the executor only after identity, authority, lifecycle, plan, and command checks pass.

## Before you begin

Start with parsed application inputs, an explicit profile, and the trust, state, custody, or provider ports required by this operation. Do not construct semantic wire objects by hand.

## Build the bounded path

Parse the command, verify and reserve authority, seal exact provider-independent bytes, acquire the gateway only from the native verified handle, perform the effect, then journal and sign the terminal receipt.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

The gateway receives the minimum provider request after durable reservation and returns a closed, receipt-bound outcome.

## Fail closed

Application code cannot mint the handle; successful transport, approval, signature, or provider authentication alone cannot open the gateway. Provider secrets never enter the authority artifact.

## Continue

Use Resume rather than a new Execute call when the terminal provider result is not yet known.

_Page identity: auths.page.architecture.trust-boundaries/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

