# Create exact authority

Create bounded authority for one actor and one exact effect. The operation, resource, constraints, expiry, and use count become part of the signed commitment.

## Parameters

- `actor` — required `Identity`; the person or agent receiving authority.
- `action` — required `Action`; the exact application effect that may occur.
- `uses` — optional positive integer; maximum successful executions. Defaults to one.
- `expiresIn` — optional duration; how long the authority remains eligible.

## Rust

```rust
let authority = auths.create(CreateAuthority {
    actor,
    action,
    uses: 1,
    expires_in: Duration::from_secs(600),
})?;
```

## TypeScript

```typescript
const authority = await auths.create({
  actor,
  action,
  uses: 1,
  expiresIn: "10m",
});
```

## Python

```python
authority = auths.create(
    actor=actor,
    action=action,
    uses=1,
    expires_in="10m",
)
```
