# Verify the proof locally

Verify a receipt without executing an effect or trusting transport success. The default projection is bounded and inert: it answers what was authorized and what outcome was observed.

## Parameters

- `receipt` — required `Receipt`; the signed decision or execution receipt.
- `trust` — required `TrustContext`; accepted verification material and identity evidence.
- `disclosure` — optional `summary | full`; authorized projection returned to the caller.

## Rust

```rust
let proof = auths.verify(receipt, trust)?
    .disclose(Disclosure::Summary)?;

assert_eq!(proof.outcome(), Outcome::Completed);
```

## TypeScript

```typescript
const proof = auths.verify({ receipt, trust })
  .disclose("summary");

assert.equal(proof.outcome, "completed");
```

## Python

```python
proof = auths.verify(receipt=receipt, trust=trust) \
    .disclose("summary")

assert proof.outcome == "completed"
```
