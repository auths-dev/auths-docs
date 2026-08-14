# Protect a service effect

Submit exact authority to the open production Runtime API and preserve recovery state.

## Outcome

A service accepts a bounded request over HTTPS, reserves it durably, and distinguishes completion from a recoverable or unknown provider outcome.

## Build

Tested scenario: `auths.scenario.rest-effect/1`.

## Production boundary

The Runtime API requires HTTPS and durable state. Provider credentials stay behind the closed gateway and never enter the caller SDK.

## Failure path

A provider-unknown outcome requires observation and reconciliation before any retry. Resume the same execution identity rather than creating a fresh request.

_Page identity: auths.page.start.runtime/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

