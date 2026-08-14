# MCP client

Attach bounded authority to an MCP tool call from an agent client.

## Outcome

The client selects a declared tool profile, canonicalizes its arguments, and submits the call with a narrower proof.

## Before you begin

Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.

## Build the bounded path

Discover the tool, parse arguments through its profile, delegate authority to the agent or server audience, attach the sealed Auths command to the MCP request, and preserve the returned receipt.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Success means

The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.

## Fail closed

A prompt-authored proof, undeclared tool, changed arguments, wrong server audience, transport-only acknowledgement, or replay is rejected.

## Continue

Protect the MCP server so provider credentials stay outside the client and model.

_Page identity: auths.page.agents.mcp-client/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

