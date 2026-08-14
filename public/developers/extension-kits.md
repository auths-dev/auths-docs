# Extension kits

Implement identity, suite, trust, status, approval, custody, state, transport, gateway, or profile ports.

## Outcome

A replaceable adapter satisfies a narrow typed contract and conformance suite without changing core semantics.

## Before you begin

Choose exactly one port, read its ownership and threat boundary, and start from the maintained in-memory or reference adapter rather than a second semantic implementation.

## Build the bounded path

Parse bounded inputs into opaque adapter-owned types, implement stable closed outcomes, add positive plus adversarial fixtures, and qualify failures, concurrency, cancellation, and observability.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Success means

The adapter can be swapped without changing application authority artifacts or the other ports.

## Fail closed

Implicit fallbacks, secret leakage, unbounded parsing, language-specific semantic decisions, swallowed uncertainty, or cross-port dependencies fail review.

## Continue

Publish the adapter independently when Auths should not own its lifecycle.

_Page identity: auths.page.developers.extensions/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

