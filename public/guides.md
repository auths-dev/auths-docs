# Build a trustworthy path one boundary at a time

These guides are organized around outcomes, not crate names or internal machinery. Start with the boundary you need to establish today, then add sophistication only when the application requires it.

## Establish the authority boundary

Use [Authenticate identity without granting authority](/guides/authenticate-identity) when you only need to exchange or verify public identity material. Use [Verify existing authority](/guides/verify-authority) when another system will execute the effect. Use [Execute one exact action](/guides/execute-exact-action) when Auths must stand in front of the provider gateway.

## Give software narrower autonomy

[Delegate narrower authority to an agent](/guides/delegate-agent) shows how a child receives less than its parent. [Approvals and ordered plans](/guides/approvals-and-ordered-plans) adds transaction-bound human or organizational consent without turning an approval into a reusable permission flag.

## Operate without guessing

[Replay, recovery, and provider uncertainty](/guides/replay-recovery-and-provider-unknown) distinguishes safe retries from ambiguous remote outcomes. [Receipts and bounded disclosure](/guides/receipts-and-disclosure) explains how to prove what happened without publishing sensitive operational detail. [Build a production integration](/guides/production-integration) replaces development custody and state with durable mechanisms.

## Extend at a narrow port

[Build and qualify an adapter](/guides/adapter-authoring) is for teams integrating another identity method, signer, transport, status source, state store, or provider. Adapters establish facts or perform bounded work; they do not redefine Auths semantics.

| Outcome | Safe boundary |
| --- | --- |
| Denied | Provider was not reached |
| Indeterminate | Required trustworthy facts were unavailable; provider was not reached |
| Recoverable | Resume only through the original execution reference |
| Provider unknown | Reconcile; never blindly retry |
