# Evaluate locally

Run the complete production topology locally before choosing infrastructure.

## Outcome

A local isolated runtime proves health, version, trust, custody, durable reservation, gateway execution, receipts, and replay denial.

## Before you begin

Use disposable local state and development custody; keep the same ports and closed gateway boundaries intended for production.

## Build the bounded path

Start dependencies, check health and version, run the runtime-effect fixture, verify its receipt, replay the command, stop and restart the runtime, then resume the recorded execution.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

The effect occurs once, replay is denied, state survives the restart, and the receipt verifies outside the runtime.

## Fail closed

Missing dependencies, contract mismatch, non-HTTPS production configuration, state loss, receipt mismatch, or a second provider effect blocks deployment.

## Continue

Choose the deployment topology and replace one development adapter at a time.

_Page identity: auths.page.operations.evaluate/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

