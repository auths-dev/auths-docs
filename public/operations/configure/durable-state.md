# Durable state

Configure multi-host durable state for replay, use, budget, plans, executions, and receipts.

## Outcome

Concurrent hosts share one atomic record of reservation and terminal outcome.

## Before you begin

Choose a transactional store, TLS and authentication, bounded retention, backups, restore exercises, and a failure policy that stops effects when state is unavailable.

## Build the bounded path

Provision the schema, enforce uniqueness and compare-and-set transitions, run concurrent final-use and budget tests, interrupt an execution, restart on another host, and resume the same reference.

## Run the qualified path

Tested scenario: `auths.scenario.recovery/1`.

## Success means

Exactly one reservation wins, journal transitions are monotonic, and resume converges without a second effect.

## Fail closed

Split-brain, stale reads, lost commits, unbounded rows, insecure transport, or automatic in-memory fallback blocks readiness.

## Continue

Configure custody so receipt and decision signing remains available without exposing keys.

_Page identity: auths.page.operations.state/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

