# Agent delegation

Delegate an exact tool action without giving the agent a broad credential.

## Outcome

The agent receives a child authority restricted by action, resource, time, uses, budget, audience, and depth.

## Before you begin

Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.

## Build the bounded path

Create authority at the trusted application boundary, narrow it for the agent's identity and tool call, send the signed child with canonical tool inputs, and execute through the closed gateway.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Success means

The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.

## Fail closed

Changing the tool, resource, arguments, audience, use count, budget, expiry, depth, or a critical extension is denied before the tool runs.

## Continue

Use approved plans when the exact proposed sequence requires review.

_Page identity: auths.page.agents.delegation/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

