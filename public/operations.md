# Production operations

Durable state, custody, observability, and recovery.

## Recommended: [Execution lifecycle](/operations/execution-lifecycle)

Separate parsing, authorization, durable reservation, provider observation, recovery, and terminal evidence.

## Recover

- [Execution lifecycle](/operations/execution-lifecycle) — Separate parsing, authorization, durable reservation, provider observation, recovery, and terminal evidence.
- [Recover and reconcile](/operations/recovery-and-reconciliation) — Resume the same execution identity after uncertain provider outcomes.

## Deploy

- [Evaluate the runtime locally](/operations/evaluate-locally) — Exercise the production boundary with development custody and state before deployment.
- [Deploy the open runtime](/operations/deploy-runtime) — Place the Auths runtime behind TLS with explicit dependency ownership.

## Observe

- [Observe Auths safely](/operations/observability) — Measure liveness, readiness, dependencies, outcomes, and latency without leaking authority.

## Maintain

- [Back up and restore](/operations/backup-and-restore) — Restore state without reopening replay, budget, use, or recovery windows.
- [Upgrade and roll back](/operations/upgrade-and-rollback) — Change runtime bytes without splitting semantic, state, or documentation identities.
- [Retain and disclose receipts](/operations/receipt-retention) — Preserve evidence while minimizing sensitive operational detail.

## Incident response

- [Incident response runbooks](/operations/incidents) — Stop, preserve evidence, reconcile, recover, and escalate without widening authority.

## Related topics

- [Assurance](/assurance) — Claims linked to bounded evidence and limitations.

_Page identity: auths.page.operations.runtime/1 · Product contract: auths.page.operations.runtime/1_

