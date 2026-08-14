# Approved plans

Require human or organizational approval for the exact ordered work an agent proposes.

## Outcome

Approvers review the same plan commitment that the runtime will consume.

## Before you begin

Name the exact tool effect, place its provider credential behind a trusted gateway, and give the agent only parsed public inputs plus explicitly delegated authority.

## Build the bounded path

Parse the agent proposal into profile actions, construct the ordered plan, create the approval signing request, collect typed responses, verify the threshold, then execute members in order.

## Run the qualified path

Tested scenario: `auths.scenario.approved-plan/1`.

## Success means

The permitted operation executes once, the caller receives a closed outcome, and independent verification binds the receipt to the delegated authority and exact command.

## Fail closed

Prompt changes, member replacement, reordered work, mutation after approval, reused approval responses, unmet threshold, and expired approval deny the plan.

## Continue

Add multi-agent handoffs only by delegating a narrower plan or member scope.

_Page identity: auths.page.agents.approved-plan/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

