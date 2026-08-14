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

_Page identity: auths.page.authority.lifecycle.budgets/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

