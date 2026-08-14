# Test agent authority

Test agents against widening, substitution, replay, ambient credentials, and uncertain providers.

## Outcome

The harness proves that a model or orchestrator cannot convert untrusted text or successful delivery into authority.

## Before you begin

Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.

## Build the bounded path

Run the permitted tool, then mutate prompt intent, tool name, arguments, plan order, identity, audience, use state, receipt bytes, and provider result. Verify normalized outcomes and provider reachability.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Success means

The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.

## Fail closed

Any prohibited effect, language disagreement, prompt-derived bypass, automatic fresh retry, or missing evidence is a release-blocking failure.

## Continue

Keep adversarial fixtures beside each tool profile and run them against packaged SDKs.

_Page identity: auths.page.agents.testing/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

