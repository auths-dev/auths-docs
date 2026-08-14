# Disclosure

Inspect evidence that receipt views are bounded and authority-controlled.

## What the claim says

Receipt integrity and receipt disclosure are separate decisions. Unauthorized callers receive an opaque view; summary and full projections are native-owned.

## Release evidence

Claim: `auths.claim.bounded-disclosure/1` · status `passing`

Receipt inspection defaults to opaque or bounded views and requires authority for full disclosure.

Evidence: `release/docs/runtime-facts-v1.json`

SHA-256: `3229ccc5a4adbcdfd4b55bdca58ab9e7e5c333719aeff3a0dba54976e6fef1f1`

Reproduce:

- `cargo xtask product-conformance`

Scope: Maintained receipt summary and disclosure operations and their public runtime contract.

Limitation: Deployment retention, access control, and downstream handling remain application responsibilities.

## What remains true

Public artifacts contain bounded commitments and verification material rather than raw provider payloads or secrets.

## What would weaken or withdraw it

Unsafe downstream logging, overbroad retention, application-authored views, or disclosure-policy regression remains a deployment or product failure.

## Continue

Review receipt retention and the disclosure incident runbook before exposing evidence APIs.

_Page identity: auths.page.assurance.disclosure/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

