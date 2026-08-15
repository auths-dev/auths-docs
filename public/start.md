# Start with one boundary you can prove

Auths is for software that must do something consequential without receiving broad, reusable permission. The quickest way to understand it is to protect one exact application effect: name the operation and resource, bind the exact action bytes, verify the authority, and allow only the resulting closed command into your provider gateway.

If you are new to the model, begin with [What is Auths?](/start/what-is-auths). It explains the distinction between identity, delivery, approval, authority, and execution. Those concepts are deliberately separate: a signed request can prove who signed it without proving the signer may perform the requested effect.

If you want to evaluate the SDK, choose a maintained path:

- [TypeScript quickstart](/start/typescript) for a protected MCP-style action in Node.js.
- [Python quickstart](/start/python) for the same product workflow with async resource ownership.
- [Rust offline verification](/start/rust-offline-verification) when you need deterministic verification without networking, custody, mutable state, or execution authority.

Each quickstart uses product-owned, digest-verified source and states its
current qualification status. No parallel example or result is invented.

> **Prelaunch · pre-audit**
>
> The public surface is a repository preview. Pin the exact product revision before evaluating it, and do not treat the development composition as production durable.
> Product revision: `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

## What success looks like

Your first integration should prove two outcomes: the declared action reaches the provider exactly once, and a changed action is denied before the provider is contacted. Do not start by modeling an entire organization. A narrow end-to-end boundary gives you a trustworthy base for delegation, approvals, recovery, and receipts later.

## Continue

- Learn [how verification works](/guides/verification-model).
- Follow the [exact-action execution guide](/guides/execute-exact-action).
- Inspect the [examples by security question](/examples).
