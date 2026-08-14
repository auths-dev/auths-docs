# Revocation and status

Apply issuer-owned status without pretending it is an offline cryptographic fact.

## Model

Status is an explicit trusted input resolved by an application-owned status provider. It can express active, revoked, suspended, unknown, or unavailable according to the profile.

## What remains true

The decision commits the status evidence it used. Cached status obeys declared freshness; absence is not interpreted as active.

## Where it fails closed

Revoked, suspended, stale, unknown, or unavailable status returns a closed lifecycle outcome. Offline verification must state when no current status was consulted.

## Continue

Choose freshness and availability behavior appropriate to the effect's consequence.

_Page identity: auths.page.authority.lifecycle.revocation/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

