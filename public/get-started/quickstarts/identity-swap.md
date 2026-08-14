# Swap identity suites without changing authority

Run the same authority workflow with two suites and prove that a mislabelled suite fails verification.

Scenario: `auths.scenario.identity-swap/1` · Expected time: 14 minutes

## 1. Start from a clean consumer

Install the selected SDK in a supported runtime. Provider credentials stay behind the closed gateway.

## 2. Name the exact boundary

- Allowed: Verify Ed25519 and P-256 projections
- Prohibited: Label Ed25519 material as P-256

## 3. Execute the permitted effect

Expected outcome: `authorized`.

## 4. Break safely

Expected stable denial: `suite_mismatch`. The provider is not reached.

## 5. Continue

Keep the scenario as a conformance fixture while replacing development adapters.

[Download exact cross-language project](/downloads/quickstarts/identity-swap.json)

_Page identity: auths.page.quickstart.identity-swap/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

