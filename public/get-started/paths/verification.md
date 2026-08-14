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

_Page identity: auths.page.start.verify/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

