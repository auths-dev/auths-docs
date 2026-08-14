# Execute through a closed gateway

Authorize the exact command, reserve its bounded use, and submit it through an application-owned gateway. The result preserves denied, indeterminate, recoverable, and completed outcomes.

## Parameters

- `authority` — required `Authority`; authority covering the exact command.
- `action` — required `Action`; the effect requested from the gateway.
- `gateway` — required `Gateway`; application-owned access to provider credentials.
- `idempotencyKey` — optional string; stable key for safe observation and resume.

## Rust

```rust
let outcome = auths
    .execute(authority, action, gateway)
    .idempotency_key("incident-842:restart:1")
    .await?;
```

## TypeScript

```typescript
const outcome = await auths.execute({
  authority,
  action,
  gateway,
  idempotencyKey: "incident-842:restart:1",
});
```

## Python

```python
outcome = await auths.execute(
    authority=authority,
    action=action,
    gateway=gateway,
    idempotency_key="incident-842:restart:1",
)
```
