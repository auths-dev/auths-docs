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

_Page identity: auths.page.identity-trust.exchange/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

