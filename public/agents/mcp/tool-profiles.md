# Tool profiles

Define canonical action, resource, argument, budget, and receipt mappings for MCP tools.

## Outcome

A tool profile converts bounded MCP arguments into one stable Auths action without embedding transport or provider credentials.

## Before you begin

Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.

## Build the bounded path

Version the tool identity, parse bounded arguments, canonicalize the resource and effect bytes, declare critical constraints, and add success plus widening fixtures across all SDKs.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Success means

The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.

## Fail closed

Unknown tools, unbounded arguments, ambiguous canonicalization, hidden provider parameters, profile version mismatch, and dropped critical constraints fail qualification.

## Continue

Keep the profile reusable across MCP transports and agent frameworks.

_Page identity: auths.page.agents.mcp.profiles/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

