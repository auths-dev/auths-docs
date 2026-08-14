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

_Page identity: auths.page.start.agent/1 · Contract digest: 748877813ac4250d18cb846bb1c751182796c10967cc92b73c5f56f0295169a4_

