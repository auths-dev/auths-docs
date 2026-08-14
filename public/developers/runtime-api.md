# Runtime API

Call the production HTTPS runtime from any language or service boundary.

## Outcome

A client checks health and version, submits bounded authority and sealed commands, handles closed outcomes, resumes existing executions, and requests authorized receipt views.

## Before you begin

Use one HTTPS origin whose release identity and trust are explicitly configured. Keep provider credentials, signer custody, and durable state behind the service.

## Build the bounded path

Call health and version first, create or bring authority, execute with an idempotency commitment, switch on the complete outcome union, resume only by opaque reference, and verify the returned receipt.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

A packaged consumer completes once and the exact Runtime API reference matches the deployed contract digest.

## Fail closed

Non-HTTPS endpoints, version mismatch, unknown outcome, invalid request, timeout after provider access, or missing receipt cannot be treated as success.

## Continue

Open generated Runtime API reference for exact methods, paths, limits, and schemas.

_Page identity: auths.page.developers.runtime-api/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

