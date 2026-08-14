# Upgrade and rollback

Upgrade or roll back runtime releases while preserving semantic and state compatibility.

## Outcome

A rollout changes implementation only after release contracts, stores, profiles, fixtures, and receipts agree.

## Before you begin

Pin source, SDK, contract, schema, profile, and evidence identities; back up state; qualify packaged consumers; stage the new runtime; and define rollback before migration.

## Build the bounded path

Run health and version checks, differential fixtures, concurrent state tests, a real canary effect, receipt verification, recovery, and rollback rehearsal before expanding traffic.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

Old and new hosts agree where overlap is supported, terminal receipts remain verifiable, and rollback does not reopen consumed authority.

## Fail closed

Semantic drift, schema incompatibility, mixed-version disagreement, receipt change, state loss, or unqualified artifact blocks rollout.

## Continue

Retain the exact release and evidence bundle used for every production window.

_Page identity: auths.page.operations.upgrade/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

