# Deploy the runtime

Deploy the open runtime for durable reservations, recovery, and closed provider gateways.

## Outcome

An HTTPS caller can submit one bounded effect while credentials and durable state remain server-side.

## Before you begin

Provide TLS, explicit trust configuration, durable state, signer custody, and a closed gateway for the provider effect.

## Build the bounded path

Check health and version, create authority, submit the command, inspect the terminal outcome, and retain its receipt.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

The runtime commits replay and budget state before the effect, and returns a stable outcome after execution.

## Fail closed

Untrusted HTTP, contract mismatch, missing custody, or unavailable durable state stops execution rather than falling back to an unsafe path.

## Continue

Continue to Production operations for topology, observability, recovery, and incident procedures.

_Page identity: auths.page.start.runtime/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

