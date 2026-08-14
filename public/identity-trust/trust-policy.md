# Trust policy

Define which issuers, roots, resolvers, suites, audiences, and freshness windows are acceptable.

## Model

Trust policy is caller-owned input to verification. It selects acceptable roots and issuers, constrains resolver results, allows explicit suites, and establishes the observation time and freshness rules.

## What remains true

A signature proves possession of a key; trust policy decides whether that key matters here. Policy is explicit, immutable for one decision, and committed into evidence when the workflow requires reproducibility.

## Where it fails closed

Correct signatures under an untrusted root, stale bundle, wrong audience, disabled suite, or ambiguous resolver are not partially trusted. They fail as trust outcomes rather than cryptographic success.

## Continue

Construct the smallest verification context for the application boundary and test every excluded root and suite.

_Page identity: auths.page.identity-trust.policy/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

