# Test identity and trust

Test identity sources, suites, and trust policy with positive and adversarial fixtures.

## Outcome

The test suite proves identical outcomes for supported identities and stable failures for every excluded shape.

## Before you begin

Choose the verification method, suite label, bounded public evidence, and explicit trust inputs. No capability, approval, plan, transport, or provider object is required.

## Build the bounded path

Run Ed25519 and P-256 success fixtures, then mutate the suite label, verification method, root, freshness, message bytes, and evidence length. Compare normalized Rust, TypeScript, and Python outcomes.

## Run the qualified path

Tested scenario: `auths.scenario.offline-verification/1`.

## Success means

The verifier binds the exact method, suite, public material, application bytes, and trusted context and returns the same closed outcome in Rust, TypeScript, and Python.

## Fail closed

Any language disagreement, fallback to another suite, network-dependent result, or acceptance of an unknown root fails qualification.

## Continue

Keep identity exchange independent. Add bounded authority only if the verified identity must be permitted to perform an effect.

_Page identity: auths.page.identity-trust.testing/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

