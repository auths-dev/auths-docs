# Plan adoption

Choose one effect and map the ownership boundaries before writing integration code.

## Outcome

A written adoption slice identifies the caller, authority issuer, trust inputs, state owner, signer, gateway, provider credential, and receipt consumer.

## Before you begin

Bring the current request shape, identity evidence, policy decision, approval flow, credential location, retry behavior, and audit record for one operation.

## Build the bounded path

Map each existing responsibility to Identity, Authority, Runtime, or the adjacent system; then run the closest quickstart and record deliberate differences.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Success means

Every responsibility has one owner and the first cutover does not require replacing unrelated systems.

## Fail closed

Stop if provider credentials would enter an Auths artifact or if application code would reimplement attenuation or verification semantics.

## Continue

Choose the relevant composition page and enter shadow mode.

_Page identity: auths.page.adopt.plan/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

