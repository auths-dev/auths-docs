# Raw public keys

Exchange method- and suite-labelled public keys as ordinary bounded data.

## Outcome

Two peers can exchange a public identity and verify signed application bytes with no authority or approval setup.

## Before you begin

Choose the verification method, suite label, bounded public evidence, and explicit trust inputs. No capability, approval, plan, transport, or provider object is required.

## Build the bounded path

Encode the public material with its exact suite and verification method, send it over any bounded transport, parse it, and verify the signed message under caller-supplied trust.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Success means

The verifier binds the exact method, suite, public material, application bytes, and trusted context and returns the same closed outcome in Rust, TypeScript, and Python.

## Fail closed

Malformed evidence, an unknown suite, a mislabelled key, method mismatch, or changed message bytes fails without invoking any authority logic.

## Continue

Keep identity exchange independent. Add bounded authority only if the verified identity must be permitted to perform an effect.

_Page identity: auths.page.identity-trust.sources.raw-keys/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

