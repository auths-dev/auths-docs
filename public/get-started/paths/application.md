# Protect an application effect

Protect a REST handler, job, or application function with one-use authority.

## Outcome

A caller can perform one exact application effect and receives a decision and execution receipt.

## Before you begin

Isolate the effect behind one function and keep its service credential outside untrusted caller code.

## Build the bounded path

Create authority for the exact action and resource, execute it through the SDK boundary, and verify the returned receipt before reporting success.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Success means

The permitted request succeeds once and its receipt binds the authority, command, context, and outcome.

## Fail closed

A changed resource, replayed authority, or mutated command is denied before the protected function runs.

## Continue

Add durable runtime state when the effect must survive process or host failure.

_Page identity: auths.page.start.local/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

