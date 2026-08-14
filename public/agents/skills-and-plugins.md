# Skills and plugins

Package Auths-aware skills and plugins without embedding semantic meaning or secrets in prompts.

## Ownership boundary

The agent framework, skill registry, and plugin lifecycle remains application-owned. Auths owns only the typed authority, native verification, closed execution boundary, and portable evidence composed around it.

## Data flow

A versioned skill declares which Auths profile and operation it calls; runtime code parses tool inputs and invokes the SDK outside the language model context.

## Secrets

Agent prompts, tool arguments, and Auths artifacts contain no ambient provider credential. The closed gateway acquires credentials only after native authorization and durable reservation.

## State

The application owns agent memory and orchestration. Auths runtime state owns uses, budgets, replay, plan progress, recovery, and receipts for protected effects.

## Failure ownership

Prompt substitution, tool widening, stale identity, transport success, replay, and provider uncertainty remain separate closed outcomes and cannot be converted into success by agent reasoning.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Limitations

A skill is integration convenience, not a new authority source. It cannot replace native verification or gateway isolation.

_Page identity: auths.page.agents.skills/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

