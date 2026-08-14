# Execute through the open runtime

Send one sealed command through the HTTPS runtime and prove that exact replay is denied.

Scenario: `auths.scenario.runtime-effect/1` · Expected time: 12 minutes

## 1. Start from a clean consumer

Install the selected SDK in a supported runtime. Provider credentials stay behind the closed gateway.

## 2. Name the exact boundary

- Allowed: Request report weekly once
- Prohibited: Replay request report weekly

## 3. Execute the permitted effect

Expected outcome: `completed`.

## 4. Break safely

Expected stable denial: `exact_replay`. The provider is not reached.

## 5. Continue

Keep the scenario as a conformance fixture while replacing development adapters.

[Download exact cross-language project](/downloads/quickstarts/runtime-effect.json)

_Page identity: auths.page.quickstart.runtime-effect/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

