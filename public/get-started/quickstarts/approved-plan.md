# Run one approved plan

Bind approval to an exact ordered plan and prove that replacing a member invalidates it.

Scenario: `auths.scenario.approved-plan/1` · Expected time: 18 minutes

## 1. Start from a clean consumer

Install the selected SDK in a supported runtime. Provider credentials stay behind the closed gateway.

## 2. Name the exact boundary

- Allowed: Quarantine service, then rotate token
- Prohibited: Replace rotate token with delete service

## 3. Execute the permitted effect

Expected outcome: `completed`.

## 4. Break safely

Expected stable denial: `approval_substitution`. The provider is not reached.

## 5. Continue

Keep the scenario as a conformance fixture while replacing development adapters.

[Download exact cross-language project](/downloads/quickstarts/approved-plan.json)

_Page identity: auths.page.quickstart.approved-plan/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

