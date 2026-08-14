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

_Page identity: auths.page.operations.custody/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

