# Verify without executing

Verify a receipt or signed identity without performing an effect.

## Outcome

A verifier obtains a deterministic decision from bounded bytes, trust inputs, and verification time.

## Before you begin

Obtain the exact evidence bytes and explicit trust context. Verification never infers trust from transport success.

## Build the bounded path

Parse the bounded artifact through the SDK, provide trusted context, verify locally, and inspect only the disclosure view authorized for the caller.

## Run the qualified path

Tested scenario: `auths.scenario.offline-verification/1`.

## Success means

Rust, TypeScript, and Python return the same verification outcome for the same bytes and context.

## Fail closed

Mutation, unknown suite, mismatched verification method, wrong root, stale evidence, or unauthorized disclosure remains inert and fails closed.

## Continue

Use Authority receipts for integrity semantics and Assurance for the exact evidence behind public claims.

_Page identity: auths.page.start.verify/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

