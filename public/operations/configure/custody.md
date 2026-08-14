# Custody

Keep authority and receipt signing keys behind a narrow signer port.

## Outcome

The runtime can request signatures while private key material remains in an HSM, KMS, enclave, or hardened local process.

## Before you begin

Assign key owners, permitted algorithms, stable key descriptors, rotation windows, audit logging, rate limits, backup or recovery policy, and fail-closed outage behavior.

## Build the bounded path

Register the signer, sign known requests, reject arbitrary or oversized payloads, verify public descriptors, exercise outage and rotation overlap, and confirm private material never appears in logs or artifacts.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

Only typed Auths signing requests are accepted and every signature is attributable to a configured descriptor.

## Fail closed

Raw signing access, key export, silent algorithm fallback, unknown descriptor, audit loss, or signer ambiguity stops issuance and terminal receipt signing.

## Continue

Configure explicit trust for the public descriptors and issuers.

_Page identity: auths.page.operations.custody/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

