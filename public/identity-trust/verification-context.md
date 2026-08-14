# Verification context

Build the exact trusted context used for one deterministic verification.

## Model

Trusted context is a parsed value containing roots, issuer or resolver policy, accepted suites, audience, observation time, and relevant freshness limits. Verification receives it explicitly.

## What remains true

The same artifact and context yield the same outcome across languages. Ambient process configuration, network state, or transport metadata cannot silently change the decision.

## Where it fails closed

Missing time, unknown roots, stale evidence, disabled suites, mismatched audience, or resolver uncertainty returns a closed result rather than manufacturing context.

## Continue

Keep context construction at the application trust boundary and pass only the parsed value into verification.

_Page identity: auths.page.identity-trust.context/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

