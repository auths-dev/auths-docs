# Budgets

Reserve and consume numeric or profile-defined budgets with the same atomic boundary as uses.

## Model

A budget limits cumulative effect according to a profile-owned unit such as cost, records, tokens, or capacity. The request declares its amount and durable state reserves it before execution.

## What remains true

Children may reduce available budget and executions cannot spend more than the remaining amount. The unit and canonical amount are committed.

## Where it fails closed

Negative, overflowed, mismatched-unit, over-budget, concurrent overspend, and unavailable-state requests deny before provider access.

## Continue

Keep budgets simple and domain-specific; use a policy engine for broader business policy and commit its chosen inputs separately.

_Page identity: auths.page.authority.lifecycle.budgets/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

