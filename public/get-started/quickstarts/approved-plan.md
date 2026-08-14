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

_Page identity: auths.page.quickstart.approved-plan/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

