# Key and root rotation

Rotate keys or trust roots with explicit overlap, rollback, and negative tests.

## Outcome

New identity evidence becomes valid during a bounded overlap while existing authority artifacts remain meaningful under their committed verification method.

## Before you begin

Choose the verification method, suite label, bounded public evidence, and explicit trust inputs. No capability, approval, plan, transport, or provider object is required.

## Build the bounded path

Publish the new verification material, add it to explicit trust context, verify both generations during the overlap, cut issuance to the new key, then remove the old root after retained evidence no longer requires it.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Success means

The verifier binds the exact method, suite, public material, application bytes, and trusted context and returns the same closed outcome in Rust, TypeScript, and Python.

## Fail closed

Early root removal, unbounded overlap, rollback to compromised material, method reuse, and stale resolver caches must fail visibly; rotation never silently rewrites authority.

## Continue

Keep identity exchange independent. Add bounded authority only if the verified identity must be permitted to perform an effect.

_Page identity: auths.page.identity-trust.rotation/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

