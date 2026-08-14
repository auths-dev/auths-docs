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

_Page identity: auths.page.authority.lifecycle.revocation/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

