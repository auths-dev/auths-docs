# Trust and profiles

Configure roots, issuers, resolvers, status, suites, and profiles explicitly.

## Outcome

Every verification decision receives a bounded, versioned trust and profile context rather than ambient process assumptions.

## Before you begin

Inventory trusted roots and issuers, resolver ownership, freshness limits, accepted suites, status behavior, application profiles, and rotation procedures.

## Build the bounded path

Load the configuration, verify each positive fixture, reject wrong-root and stale evidence, exercise suite swap and profile version mismatch, then record the configuration identity in runtime evidence.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Success means

Supported identities and profiles verify consistently across hosts and every excluded source returns a stable closed outcome.

## Fail closed

Unknown roots, stale bundles, resolver ambiguity, profile drift, or an unsupported suite blocks the affected request; never accept all during an outage.

## Continue

Configure gateways only after the action-to-provider mapping is qualified.

_Page identity: auths.page.operations.trust/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

