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

_Page identity: auths.page.authority.constraints/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

