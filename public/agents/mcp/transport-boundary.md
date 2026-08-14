# Transport boundary

Keep MCP, HTTPS, Iroh, queues, and local calls independent from authorization.

## Model

Transport moves bounded identity, authority, command, and receipt bytes. Auths parses and verifies those bytes after delivery. A transport adapter may authenticate a peer, but that authentication is only an explicit trust input.

## What remains true

Successful delivery cannot authorize an effect. Failed delivery cannot consume authority unless the durable execution boundary recorded a reservation. The same artifact verifies regardless of transport.

## Where it fails closed

Duplicate delivery, reordered messages, partial frames, oversized inputs, authenticated-but-unauthorized peers, and transport acknowledgement without provider outcome remain closed.

## Continue

Choose transport for reachability and reliability; choose Auths authority and runtime state for permission and exactly-once effect control.

_Page identity: auths.page.agents.mcp.transport/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

