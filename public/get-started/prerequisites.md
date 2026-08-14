# Prerequisites

Prepare the smallest environment required by your chosen Auths path.

## Outcome

You will have one maintained SDK, a supported runtime for that SDK, and an application effect that can be isolated behind a function or service boundary.

## Before you begin

Choose Rust, TypeScript, or Python. A local quickstart needs no hosted Auths runtime; production execution additionally needs an HTTPS runtime endpoint and its explicit trust configuration.

## Build the bounded path

Install one SDK, identify the exact effect to protect, and keep provider credentials outside the caller. Use the tested local scenario to confirm the toolchain before adding identity providers, approvals, or remote transport.

## Run the qualified path

Tested scenario: `auths.scenario.local-rest-effect/1`.

## Success means

The installed consumer can create, execute, and verify the qualified local fixture, including its stable denial path.

## Fail closed

Stop if the SDK version, fixture release, or runtime contract does not match. Do not compensate by reconstructing Auths semantics in application code.

## Continue

Choose the shortest outcome path for your system, then move to production operations only when the local boundary is clear.

_Page identity: auths.page.start.prerequisites/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

