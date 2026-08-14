# Adopt incrementally

Adopt Auths around one effect while existing identity, policy, approval, and provider systems continue to operate.

## Recommended: [Plan adoption](/get-started/adoption/plan)

Choose one effect and map the ownership boundaries before writing integration code.

## Adopt incrementally

- [Plan adoption](/get-started/adoption/plan) — Choose one effect and map the ownership boundaries before writing integration code.
- [Signed requests](/get-started/adoption/signed-requests) — Bind an existing signed request to narrower authority and execution state.
- [OAuth and OIDC](/get-started/adoption/oauth-oidc) — Keep OAuth or OIDC authentication while adding effect-specific machine authority.
- [API keys](/get-started/adoption/api-keys) — Move a broad API key behind a closed gateway and expose only bounded Auths authority.
- [Cloud IAM](/get-started/adoption/cloud-iam) — Use short-lived cloud credentials behind a provider gateway without turning IAM into portable authority.
- [Policy engines](/get-started/adoption/policy-engines) — Use a Cedar, OPA, or relationship decision as explicit context without duplicating the policy engine.
- [Capability systems](/get-started/adoption/capabilities) — Compose an existing capability token with Auths lifecycle and execution boundaries.
- [Approval systems](/get-started/adoption/approvals) — Bind an existing approval provider to exact Auths plan bytes.
- [Shadow mode](/get-started/adoption/shadow-mode) — Compare Auths decisions with live traffic without authorizing provider effects.
- [Cut over one effect](/get-started/adoption/cutover) — Move one effect behind Auths enforcement with a bounded rollback plan.

_Page identity: auths.page.start.adopt/1 · Product contract: auths.page.start.adopt/1_

