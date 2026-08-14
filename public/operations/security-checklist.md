# Security checklist

Apply a production security checklist to every Auths boundary.

## Outcome

The deployment has explicit owners and fail-closed controls for ingress, trust, state, custody, gateways, evidence, dependencies, and operators.

## Before you begin

Inventory assets and actors, threat-model each port, enforce TLS and least privilege, isolate credentials, bound every parser, patch dependencies, redact telemetry, protect backups, and require reviewed recovery paths.

## Build the bounded path

Run positive, denial, replay, mutation, outage, compromise, recovery, disclosure, and supply-chain exercises against packaged artifacts.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

Every boundary has a named owner, a qualified positive path, an adversarial path, a monitored failure, and a rehearsed recovery.

## Fail closed

No direct provider path, exported key, ambient trust, permissive fallback, unbounded input, blind retry, unaudited full disclosure, or unknown release is acceptable.

## Continue

Schedule outside security review after the operational evidence is reproducible.

_Page identity: auths.page.operations.security/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

