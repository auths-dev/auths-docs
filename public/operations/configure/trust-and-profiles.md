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

_Page identity: auths.page.operations.trust/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

