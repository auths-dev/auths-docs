# Provider gateways

Map verified sealed commands to least-privilege provider effects behind closed gateways.

## Outcome

Provider credentials are acquired only after native authorization and durable reservation.

## Before you begin

Define one bounded gateway operation, provider credential source, idempotency behavior, response classifier, timeout, reconciliation method, and redaction policy.

## Build the bounded path

Parse the sealed command, map exact fields, acquire a short-lived credential, invoke the provider with the committed idempotency key, classify success, denial, failure, or unknown, then persist the result before returning.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

The provider sees one minimal request and the execution receipt binds its closed outcome without exposing secrets.

## Fail closed

Unmapped fields, credential leakage, non-idempotent retry, ambiguous response, timeout, or provider-unknown state stops fresh execution and enters reconciliation.

## Continue

Instrument outcome and latency signals, then write the provider-unknown runbook.

_Page identity: auths.page.operations.gateways/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

