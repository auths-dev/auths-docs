# Examples by security question

Examples are evidence, not decoration. Choose one by the security boundary you need to evaluate, run it from the pinned product source, and change the committed bytes or context to observe the fail-closed path. A polished interface is not proof that an authorization property holds.

Do not choose an Auths example because its provider logo resembles your stack.
Choose it because it tests the security question you need answered.

Every example here is repository evidence, not a claim that the corresponding
provider integration is a supported public SDK profile. Maturity labels
distinguish a `Minimal example`, `Interactive demo`, `Production-shaped
reference`, `Benchmark/testkit`, or `Demo integration`.

The currently qualified public binding profile is generated from the pinned
public topology. At present, provider-specific demos beyond that topology must
remain labelled as demos even when their architecture is sophisticated.

### Pinned public topology

Source: [`bindings/public-topology-v1.json`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/public-topology-v1.json) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

- Qualified profiles: `auths.github.issue-address/1`, `auths.mcp/1`, `auths.opentofu.saved-plan-apply/1`, `auths.postgresql.bounded-update/1`
- Framework contracts: `atomic-reservation-store`, `signer-custody`

| Layer | TypeScript | Python |
| --- | --- | --- |
| product | `@auths-dev/sdk`, `@auths-dev/sdk/identity`, `@auths-dev/sdk/verify` | `auths`, `auths.identity`, `auths.verify` |
| vertical | `@auths-dev/sdk/profiles` | `auths.profiles` |
| mechanism | `@auths-dev/sdk/integrations` | `auths.integrations` |
| extension | `@auths-dev/sdk/framework` | `auths.framework` |
| test | `@auths-dev/sdk/testkit` | `auths.testkit` |

## Can I verify authority without a service?

Start with the offline verifier when your question is whether Auths can make a
deterministic decision from explicit local bytes. This is the smallest proof
of the protocol boundary: no resolver, network, database, clock, replay store,
private key, or provider is involved.

It proves the supported Rust facade can verify the committed proof, action,
and trusted context as an external consumer. It does not prove runtime replay
protection, provider execution, or production custody.

**Minimal example**

- [`demos/offline-verification`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/offline-verification)

## Can an agent call one protected tool without receiving broad credentials?

Use the MCP examples to evaluate the shortest supported closed-profile
workflow. The important boundary is not that an agent can call a tool; it is
that the configured provider is entered only for the exact authorized tool
action, while an undeclared action is denied before provider entry.

The live lab can help a reader inspect the stages interactively. The smaller
MCP demo is better for understanding the native integration without unrelated
application architecture.

**Interactive demo**

- [`demos/mcp/auths-mcp-demo`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/mcp/auths-mcp-demo)
- [`demos/live-lab`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/live-lab)
- [`demos/live-service`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/live-service)

## Can two organizations authorize one exact joint response?

The cross-company incident-response demo is the strongest collaboration
journey. It combines separate identity systems, distinct organizations,
threshold approval bound to the same ordered plan, diagnostic and remediation
agents, closed provider gateways, HTTPS and Iroh delivery, durable reservation,
unknown-outcome handling, and bounded receipt disclosure.

It proves a production-shaped architecture and adversarial behavior end to
end. Its hosted persistence, identity adapters, provider effects, and custody
remain demo implementations rather than production services.

**Production-shaped reference**

- [`demos/cross-company-incident-response`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/cross-company-incident-response)

## Can an uncredentialed coding agent publish only an approved change?

The GitHub issue workflow separates proposal from execution. An agent creates
a bounded Git candidate without a GitHub mutation credential. A separate
executor verifies the exact repository, issue, base, allowed change, audience,
and effect budget before acquiring a repository-scoped credential and creating
one deterministic branch and draft pull request.

The Radicle workflow explores a related collaboration problem under a
different repository and identity environment. Treat each as a cohesive domain
demo; neither is a generic “Git action” profile.

**Demo integration**

- [`demos/github-issue`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/github-issue)
- [`demos/radicle-issue`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/radicle-issue)

## Can an agent change infrastructure exactly once?

Choose Kubernetes when the action is an exact API-object rollout constrained
by workload identity and current cluster state. Choose OpenTofu when the action
is applying one previously saved plan against exact backend, workspace, state,
dependency-lock, and variable commitments.

The two demos look similar at the diagram level but intentionally retain
different actions, evidence, commands, credentials, state transitions, and
reconciliation. They prove why Auths profiles are vertical rather than a
generic infrastructure-operation dispatcher.

**Production-shaped reference**

- [`demos/kubernetes-rollout`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/kubernetes-rollout)
- [`demos/opentofu-plan`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/opentofu-plan)

## Can an agent change application or database data without holding a reusable key?

The records API demonstrates a familiar typed REST boundary over HTTPS or
Iroh. The PostgreSQL demo goes deeper: exact tenant and row selection,
before-state and after-state commitments, catalog and role rechecks, a
serializable transaction, an execution ledger, and ambiguous-commit
reconciliation.

Use the records demo to understand transport-neutral application adoption. Use
PostgreSQL to evaluate a high-consequence data mutation where database state
and transaction semantics are part of the authorization profile.

**Production-shaped reference**

- [`demos/rest-api-authorization`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/rest-api-authorization)
- [`demos/postgresql-data-change`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/postgresql-data-change)

## Can financial authority be narrower than an OAuth scope or API key?

The Stripe family separates collection, manual-capture authorization, capture,
cancellation, refunds, subscriptions, transfers, payouts, mandates, and
purchase authorization into distinct effect profiles. That separation matters:
the operations have different direction, provider preconditions, exposure,
obligations, lifecycle states, reconciliation, and receipt meaning.

These are Stripe test-mode demo integrations. They do not imply that every
Stripe operation is a qualified public SDK profile, and they do not turn local
merchant configuration into human-signed standing authority.

**Demo integration**

- [`demos/stripe-payment-collect`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-payment-collect)
- [`demos/stripe-payment-authorize`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-payment-authorize)
- [`demos/stripe-payment-capture`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-payment-capture)
- [`demos/stripe-payment-cancel`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-payment-cancel)
- [`demos/stripe-refund`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-refund)
- [`demos/stripe-subscription-create`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-subscription-create)
- [`demos/stripe-subscription-modify`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-subscription-modify)
- [`demos/stripe-subscription-cancel`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-subscription-cancel)
- [`demos/stripe-connect-transfer`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-connect-transfer)
- [`demos/stripe-payout`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-payout)
- [`demos/stripe-payment-mandate`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-payment-mandate)
- [`demos/stripe-purchase-authorization`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/stripe-purchase-authorization)

## Can I use Auths identity and Iroh without adopting capabilities?

The identity-over-Iroh demo is the smallest adoption path. It exchanges
canonical algorithm-neutral public identities over a real Iroh connection and
authenticates exact message bytes using optional adapters.

No grant, capability, approval, policy, lifecycle, store, or product runtime is
constructed. A successful Iroh connection authenticates its transport peer;
a successful signature check authenticates the exact message bytes to the
public identity. Neither fact authorizes an application effect or prevents
replay.

**Interactive demo**

- [`demos/identity-iroh`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/identity-iroh)

## Do the mechanisms hold under concurrency and adversarial inputs?

Benchmarks and testkits answer engineering questions rather than tell a
product story. Use them to evaluate bounds, concurrency, replay, candidate
stores, custody adapters, transports, and cross-language behavior. They do not
demonstrate a deployable application.

**Benchmark/testkit**

- [`demos/benchmarks`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/benchmarks)
- [`demos/testkit`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/testkit)
- [`demos/matrix`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/matrix)
