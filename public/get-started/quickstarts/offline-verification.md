# Verify authority offline

Verify proof and receipt bytes locally and prove that the wrong trusted context is denied.

Scenario: `auths.scenario.offline-verification/1` · Expected time: 7 minutes

## 1. Start from a clean consumer

Install the selected SDK in a supported runtime. Provider credentials stay behind the closed gateway.

## 2. Name the exact boundary

- Allowed: Verify with the committed trusted context
- Prohibited: Verify under an unrelated trust root

## 3. Execute the permitted effect

Expected outcome: `authorized`.

## 4. Break safely

Expected stable denial: `untrusted_context`. The provider is not reached.

## 5. Continue

Keep the scenario as a conformance fixture while replacing development adapters.

[Download exact cross-language project](/downloads/quickstarts/offline-verification.json)

_Page identity: auths.page.quickstart.offline-verification/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

