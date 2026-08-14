# Resume uncertain execution safely

Resume one opaque execution reference and prove that a fresh retry cannot repeat the effect.

Scenario: `auths.scenario.recovery/1` · Expected time: 15 minutes

## 1. Start from a clean consumer

Install the selected SDK in a supported runtime. Provider credentials stay behind the closed gateway.

## 2. Name the exact boundary

- Allowed: Resume the original execution reference
- Prohibited: Create a fresh retry after provider uncertainty

## 3. Execute the permitted effect

Expected outcome: `completed`.

## 4. Break safely

Expected stable denial: `fresh_retry_prohibited`. The provider is not reached.

## 5. Continue

Keep the scenario as a conformance fixture while replacing development adapters.

[Download exact cross-language project](/downloads/quickstarts/recovery.json)

_Page identity: auths.page.quickstart.recovery/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

