# Agent identity

Compose agent, workload, user, or application identity without choosing a mandatory identity provider.

## Ownership boundary

The identity provider, workload system, or application resolver remains application-owned. Auths owns only the typed authority, native verification, closed execution boundary, and portable evidence composed around it.

## Data flow

Resolve bounded identity evidence, verify the agent's signed proposal, then bind delegation to that explicit principal and audience.

## Secrets

Agent prompts, tool arguments, and Auths artifacts contain no ambient provider credential. The closed gateway acquires credentials only after native authorization and durable reservation.

## State

The application owns agent memory and orchestration. Auths runtime state owns uses, budgets, replay, plan progress, recovery, and receipts for protected effects.

## Failure ownership

Prompt substitution, tool widening, stale identity, transport success, replay, and provider uncertainty remain separate closed outcomes and cannot be converted into success by agent reasoning.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Limitations

Identity proves who signed bytes; it cannot decide which tool the agent may run.

_Page identity: auths.page.agents.identity/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

