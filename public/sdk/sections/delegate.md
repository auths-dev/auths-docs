# Delegate narrower authority

Pass a strict subset of authority to another actor. A delegate can receive fewer uses, an earlier expiry, or a narrower action—but never more power than its parent grants.

## Parameters

- `authority` — required `Authority`; the parent authority being attenuated.
- `to` — required `Identity`; the person or agent receiving the child authority.
- `action` — optional `Action`; a narrower action within the parent boundary.
- `uses` — optional positive integer; no greater than the parent remainder.

## Rust

```rust
let child = auths.delegate(&authority, DelegateAuthority {
    to: remediation_agent,
    action: restart_service,
    uses: 1,
})?;
```

## TypeScript

```typescript
const child = await auths.delegate({
  authority,
  to: remediationAgent,
  action: restartService,
  uses: 1,
});
```

## Python

```python
child = auths.delegate(
    authority=authority,
    to=remediation_agent,
    action=restart_service,
    uses=1,
)
```
