# Protect one exact REST effect

Give one support agent authority to issue one refund—within ten minutes—and prove the outcome without sharing a root credential.

## 1. Install your SDK

Choose the language used by your application.

### Rust

```sh
# Install the Rust SDK
cargo add auths-sdk
```

### TypeScript

```sh
# Install the TypeScript SDK
npm install @auths-dev/sdk
```

### Python

```sh
# Install the Python SDK
python -m pip install auths
```

## 2. Describe the exact effect

Auths commits to the operation, resource, amount, and region. A changed byte is a different action.

### Rust

```rust
let action = RestAction::post("/v1/refunds/rf_82k")?
    .json(&Refund { amount: 4_200, currency: "gbp" })?
    .in_region("eu-west")?;

let authority = auths.create(actor, action)
    .uses(1)
    .expires_in(Duration::from_secs(600))
    .issue()?;
```

### TypeScript

```typescript
const action = rest.post("/v1/refunds/rf_82k", {
  amount: 4200,
  currency: "gbp",
}).inRegion("eu-west");

const authority = await auths.create({
  actor, action, uses: 1, expiresIn: "10m",
});
```

### Python

```python
action = rest.post("/v1/refunds/rf_82k", json={
    "amount": 4200,
    "currency": "gbp",
}).in_region("eu-west")

authority = auths.create(
    actor=actor, action=action, uses=1, expires_in="10m"
)
```

## 3. Execute once

Only `completed` means the effect is confirmed. A `recoverable` result means observe and resume rather than retry.

### Rust

```rust
match auths.execute(authority, action).await? {
    Outcome::Completed { receipt } => save(receipt),
    Outcome::Denied { code } => report(code),
    Outcome::Recoverable { reference, .. } => queue_resume(reference),
    Outcome::Indeterminate { code } => investigate(code),
}
```

### TypeScript

```typescript
const outcome = await auths.execute({ authority, action });

if (outcome.kind === "completed") save(outcome.receipt);
if (outcome.kind === "denied") report(outcome.code);
if (outcome.kind === "recoverable") queueResume(outcome.reference);
if (outcome.kind === "indeterminate") investigate(outcome.code);
```

### Python

```python
outcome = await auths.execute(authority=authority, action=action)

match outcome.kind:
    case "completed": save(outcome.receipt)
    case "denied": report(outcome.code)
    case "recoverable": queue_resume(outcome.reference)
    case "indeterminate": investigate(outcome.code)
```

## 4. Verify what Auths proved

The default receipt view answers the operational question without exposing action bodies, credentials, or raw proof bytes.

- Authority: one exact REST effect
- Actor: `support-agent`
- Uses: 1 of 1 consumed
- Outcome: effect confirmed

Replaying the request returns `replay-detected`. Changing the amount or resource returns `commitment-mismatch`.
