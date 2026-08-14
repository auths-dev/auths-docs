# Multi-agent handoffs

Pass work across multiple agents while narrowing authority at every boundary.

## Outcome

Each agent receives only the subset of actions, resources, budgets, uses, and depth needed for its contribution.

## Before you begin

Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.

## Build the bounded path

Model every handoff as an explicit delegation, bind the next agent's identity and audience, retain the signed chain, and execute terminal effects through gateways outside all agent processes.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Success means

The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.

## Fail closed

A skipped parent, widened child, depth reset, identity substitution, hidden tool, or agent-to-agent ambient credential fails verification.

## Continue

Use receipts to verify the complete chain and production patterns to assign human ownership.

_Page identity: auths.page.agents.multi-agent/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

