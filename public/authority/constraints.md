# Constraints

Control action, resource, time, use, budget, depth, audience, and critical extensions.

## Model

Constraints form a conjunction: every bound must permit the request. Action and resource describe the effect; validity limits time; uses and budget limit consumption; depth limits delegation; audience limits the intended verifier or executor; critical extensions add profile-owned restrictions.

## What remains true

Omitting a bound never means that a child may invent a broader one. Critical extensions must be understood and attenuated according to their declared semantics. Application profiles own canonical resource and action interpretation.

## Where it fails closed

Action or resource mismatch, early or late time, exhausted use, insufficient budget, excessive depth, wrong audience, and unknown or widened critical extensions each produce a stable denial before the provider is reached.

## Continue

Use the smallest combination that expresses the effect; keep policy engines outside this artifact and commit only their required evidence.

_Page identity: auths.page.authority.constraints/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

