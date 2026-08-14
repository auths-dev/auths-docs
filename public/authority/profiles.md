# Profiles

Map application actions, resources, inputs, budgets, commands, and receipts without coupling adjacent components.

## Model

A profile owns domain meaning: canonical action and resource identifiers, bounded input parsing, command construction, budget units, critical extensions, and receipt-safe projections. Maintained profiles are closed; profile-kit supports application-owned domains.

## What remains true

Profiles cannot choose identity providers, transports, state stores, signer custody, approval vendors, or provider credentials. Every profile parser is bounded and every semantic identity is versioned.

## Where it fails closed

Ambiguous resources, non-canonical input, unknown actions, incompatible versions, unbounded extensions, or profiles that smuggle credentials or transport data fail qualification.

## Continue

Begin with a maintained profile or one minimal application-owned action; expand only with differential and adversarial fixtures.

_Page identity: auths.page.authority.profiles/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

