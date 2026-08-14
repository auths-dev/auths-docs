# Protect an MCP server

Protect an MCP server tool with native verification, durable reservation, and a closed provider gateway.

## Outcome

The server exposes useful tool metadata but reaches the underlying effect only after Auths authorizes the exact call.

## Before you begin

Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.

## Build the bounded path

Parse MCP inputs, map them through the tool profile, verify attached authority and trusted context, reserve use and budget state, acquire the native gateway handle, execute, and return the bounded outcome and receipt.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.

## Fail closed

Valid MCP framing, authenticated transport, a known client, or an approval flag cannot bypass missing authority; provider uncertainty stops fresh execution.

## Continue

Define tool profiles and the transport boundary explicitly for every exposed effect.

_Page identity: auths.page.agents.protect-mcp-server/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

