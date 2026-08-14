# Protect one REST effect locally

Complete one exact REST-shaped effect and prove that changed application bytes fail closed.

Scenario: `auths.scenario.local-rest-effect/1` · Expected time: 8 minutes

## 1. Start from a clean consumer

Install the selected SDK in a supported runtime. Provider credentials stay behind the closed gateway.

## 2. Name the exact boundary

- Allowed: Publish report weekly
- Prohibited: Publish report monthly

## 3. Execute the permitted effect

Expected outcome: `completed`.

## 4. Break safely

Expected stable denial: `action_mismatch`. The provider is not reached.

## 5. Continue

Keep the scenario as a conformance fixture while replacing development adapters.

[Download exact cross-language project](/downloads/quickstarts/local-rest-effect.json)

_Page identity: auths.page.quickstart.local-rest-effect/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

