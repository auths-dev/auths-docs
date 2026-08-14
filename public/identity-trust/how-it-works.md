# How identity and trust fit

See the independent boundaries between identity evidence, cryptographic suites, trust policy, transport, and authority.

## Model

An Auths identity projection contains a verification method, suite label, and bounded public evidence. A resolver may obtain that evidence from raw keys, OIDC, SPIFFE, or an application system. Trusted context decides which result is acceptable for one verification.

## What remains true

Identity evidence authenticates exact bytes; it never grants an effect. Suite adapters verify only their declared material. Transport success supplies bytes, not trust. Authority can refer to an identity without owning its provider or key lifecycle.

## Where it fails closed

Unknown suite, method mismatch, wrong root, stale evidence, resolver ambiguity, and altered application bytes remain distinct closed results. The verifier cannot silently try a different suite or trust source.

## Continue

Choose an identity source, then choose a suite and trust policy. Open Authority only when a verified principal needs bounded permission.

_Page identity: auths.page.identity-trust.tour/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

