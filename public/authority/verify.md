# Verify

Verify authority, decisions, or receipts without acquiring an effect-capable execution handle.

## Outcome

A caller obtains a deterministic, inert result for exact artifact bytes and explicit trusted context.

## Before you begin

Start with parsed application inputs, an explicit profile, and the trust, state, custody, or provider ports required by this operation. Do not construct semantic wire objects by hand.

## Build the bounded path

Parse the artifact, supply trust, time, status, request, and profile context as required, run native verification, and project only the authorized inspection view.

## Run the qualified path

Tested scenario: `auths.scenario.offline-verification/1`.

## Success means

The same bytes and context produce the same normalized result across Rust, TypeScript, and Python without contacting a provider.

## Fail closed

Mutation, wrong trust, stale status, request mismatch, invalid chain, unauthorized disclosure, or unknown semantics fails without constructing executable authority.

## Continue

Use Receipts to understand integrity and Disclosure to control what verified evidence reveals.

_Page identity: auths.page.authority.verify/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

