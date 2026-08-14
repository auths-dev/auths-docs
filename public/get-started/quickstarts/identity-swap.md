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

_Page identity: auths.page.quickstart.identity-swap/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

