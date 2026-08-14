# Delegate one action to an agent

Give an agent exact authority for one tool without exposing ambient credentials.

## Outcome

The agent can invoke one allowed action within its time, use, and delegation bounds. It cannot manufacture wider authority.

## Build

Tested scenario: `auths.scenario.delegation/1`.

## Agent boundary

The agent proposes or presents authority. A closed application gateway verifies and performs the effect.

## Failure path

Increase the child action set or use count and observe delegation fail before execution.

_Page identity: auths.page.start.agent/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

