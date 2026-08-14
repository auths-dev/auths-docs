# Widening failures

Exercise every way a child might attempt to gain power its parent did not pass down.

## Outcome

Your test suite proves that delegation can only narrow, including application-defined critical extensions.

## Before you begin

Start with parsed application inputs, an explicit profile, and the trust, state, custody, or provider ports required by this operation. Do not construct semantic wire objects by hand.

## Build the bounded path

Generate mutations for action, resource, validity, uses, budget, depth, audience, extension presence, and extension values; verify each child against the same parent and trusted context.

## Run the qualified path

Tested scenario: `auths.scenario.agent-delegation/1`.

## Success means

Every valid narrowing is portable across SDKs, and every wider or incomparable mutation returns the same denial identity.

## Fail closed

A language disagreement, ignored critical extension, dropped parent, or accepted incomparable set is a release-blocking semantic failure.

## Continue

Keep these fixtures with the application profile and rerun them on every Auths upgrade.

_Page identity: auths.page.authority.delegate.widening/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

