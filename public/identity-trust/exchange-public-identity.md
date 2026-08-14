# Exchange public identity

Send and receive a public identity as bounded, transport-neutral data.

## Outcome

A peer can publish identity information over HTTPS, Iroh, a queue, a file, or another transport without importing capabilities.

## Before you begin

Choose the verification method, suite label, bounded public evidence, and explicit trust inputs. No capability, approval, plan, transport, or provider object is required.

## Build the bounded path

Serialize only the method, suite, and bounded public evidence; enforce size limits at ingress; parse before use; and pass the parsed identity to signature verification.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Success means

The verifier binds the exact method, suite, public material, application bytes, and trusted context and returns the same closed outcome in Rust, TypeScript, and Python.

## Fail closed

Transport authentication or delivery does not cure malformed, unsupported, stale, or untrusted identity evidence.

## Continue

Keep identity exchange independent. Add bounded authority only if the verified identity must be permitted to perform an effect.

_Page identity: auths.page.identity-trust.exchange/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

