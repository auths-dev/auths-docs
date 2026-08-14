# Auths API Reference

Create, delegate, execute, and verify precise authority using the same semantics from Rust, TypeScript, or Python.

## Install

### Rust

```sh
cargo add auths-sdk
```

### TypeScript

```sh
npm install @auths-dev/sdk
```

### Python

```sh
python -m pip install auths
```

## `create`

Create bounded authority for one actor and one exact effect.

Parameters:

- `actor` — required `Identity`; the person or agent receiving authority.
- `action` — required `Action`; the exact application effect that may occur.
- `uses` — optional positive integer; maximum successful executions.
- `expiresIn` — optional duration; how long the authority remains eligible.

## `delegate`

Pass a strict subset of authority to another actor. A delegate can receive fewer uses, an earlier expiry, or a narrower action—but never more power than its parent grants.

Parameters:

- `authority` — required `Authority`; the parent authority being attenuated.
- `to` — required `Identity`; the person or agent receiving the child authority.
- `action` — optional `Action`; a narrower action within the parent boundary.
- `uses` — optional positive integer; no greater than the parent remainder.

## `execute`

Authorize the exact command, reserve its bounded use, and submit it through an application-owned gateway.

Parameters:

- `authority` — required `Authority`; authority covering the exact command.
- `action` — required `Action`; the effect requested from the gateway.
- `gateway` — required `Gateway`; application-owned access to provider credentials.
- `idempotencyKey` — optional string; stable key for safe observation and resume.

## `verify`

Verify a receipt without executing an effect or trusting transport success.

Parameters:

- `receipt` — required `Receipt`; the signed decision or execution receipt.
- `trust` — required `TrustContext`; accepted verification material and identity evidence.
- `disclosure` — optional `summary | full`; authorized projection returned to the caller.
