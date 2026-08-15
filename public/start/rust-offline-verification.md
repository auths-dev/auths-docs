# Verify authority without gaining an execution capability

The Rust starting path is deliberately lower level than the TypeScript and
Python product SDKs. It shows the portable, effect-free verifier boundary—not a
stateful provider workflow.

Use this path when you are building a verifier, audit tool, gateway pre-check,
offline policy process, or independent implementation and you already have the
three canonical inputs.

## Run the external-consumer example

Run the maintained external-consumer example directly from the pinned product
revision. The source below is verified against its recorded digest.

> Product-owned external-consumer example from [`demos/offline-verification`](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/offline-verification).
> Source revision: `bbeb6547de33b66796aa14791bf6f047b5edb34c`. No output is synthesized by the documentation projection.

Source: [`demos/offline-verification/src/main.rs`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/demos/offline-verification/src/main.rs) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Load the verifier and canonical inputs

Import the verifier ports and embed the proof, action, and trusted-context fixture bytes.

_Pinned source lines 1–7; no output is synthesized._

```rust
use auths_ports::{PrincipalMethod, SignatureSuite};
use auths_proof::{Engine, Verdict};

const PROOF: &[u8] = include_bytes!("../../../core/fixtures/v1/valid/raw-key-chain.proof.cbor");
const ACTION: &[u8] = include_bytes!("../../../core/fixtures/v1/valid/raw-key-chain.action.cbor");
const TRUSTED_CONTEXT: &[u8] =
    include_bytes!("../../../core/fixtures/v1/valid/raw-key-chain.context.cbor");
```

#### Step 2: Build the verifier-owned context

Register accepted adapters and bind the exact executable configuration and required plan outside the proof.

_Pinned source lines 9–24; no output is synthesized._

```rust
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let method = auths_raw_key::RawKeyMethod::new()?;
    let suite = auths_signature::Ed25519Suite::new()?;
    let methods: [&dyn PrincipalMethod; 1] = [&method];
    let suites: [&dyn SignatureSuite; 1] = [&suite];
    let registries = auths_registries::ImmutableRegistries::new(&methods, &suites)?;

    // The trusted host, not the proof producer, commits the exact executable
    // configuration and required composition policy.
    let context = auths_codec::decode_verifier_context(TRUSTED_CONTEXT)?
        .with_configuration(registries.configuration_id())?;
    let required_plan = context
        .composition()
        .expected_plan()
        .ok_or("example context must require an exact plan")?;
    let context_bytes = auths_codec::encode_verifier_context(&context)?;
```

#### Step 3: Verify without executing

Run the offline kernel and project bounded diagnostic and work information from the result.

_Pinned source lines 26–37; no output is synthesized._

```rust
    let result = Engine::new(registries).verify_cbor(PROOF, ACTION, &context_bytes)?;
    let explanation = result.explanation();
    let portable = result.portable();
    let resources = result.resources();
    println!(
        "verdict={:?} code={} stage={:?} retryable={} work_units={}",
        result.verdict(),
        result.code(),
        explanation.stage(),
        explanation.retryable(),
        resources.work_units()
    );
```

#### Step 4: Inspect portable commitments

Read proof, action, context, and configuration commitments without acquiring any execution capability.

_Pinned source lines 38–47; no output is synthesized._

```rust
    println!(
        "proof={:?} action={:?} context={:?} required_configuration={:?} local_configuration={:?}",
        portable.proof_digest().as_bytes(),
        portable.action_digest().as_bytes(),
        portable.context_digest().as_bytes(),
        portable
            .required_configuration()
            .map(|configuration| *configuration.as_bytes()),
        portable.local_configuration().as_bytes()
    );
```

#### Step 5: Handle every verdict fail closed

Continue only for authorized results that satisfy the host-required plan; denied and indeterminate both stop.

_Pinned source lines 49–63; no output is synthesized._

```rust
    match result.verdict() {
        Verdict::Authorized => {
            if portable.plan_id() != Some(required_plan) {
                return Err("authorized result did not satisfy the host-required plan".into());
            }
            Ok(())
        }
        Verdict::Denied => Err(format!("stable authorization denial: {}", result.code()).into()),
        Verdict::Indeterminate => Err(format!(
            "not authorized; obtain new trusted facts before retrying: {}",
            result.code()
        )
        .into()),
    }
}
```

```bash
# Run the pinned workspace example
cargo run -p auths-proof-offline-example
```

The consumer supplies:

1. encoded proof-bundle bytes;
2. canonical action bytes; and
3. trusted-context bytes owned by the verifier.

The context is not a bag of defaults. It binds local trust anchors, evaluation
time, expected audience and challenge, accepted registries, status and
assurance policy, limits, and the exact executable verifier configuration.
The proof cannot add a trust root or weaken those requirements.

## Handle every verdict

Verification produces one of three outcomes:

- `Authorized` means the proof covers the exact canonical action under the
  supplied context.
- `Denied` means available facts establish invalidity or insufficient
  authority.
- `Indeterminate` means a required trustworthy fact was not supplied or a
  required capability is unavailable.

Both non-authorized outcomes are non-executable. Do not turn indeterminate into
“allow with warning,” and do not catch a decode failure and retry with a
permissive parser.

The result also carries a stable stage and reason code, canonical commitments,
authorized branches, assurance results, and bounded resource/work totals. Log
only the projection your threat model permits; proof and application bytes may
be sensitive.

## Mutation is a different action

Change one byte of the canonical action and verify again. The prior result must
not authorize the changed bytes. Depending on where the mutation lands, the
new input will either fail bounded canonical parsing or reach action binding
and fail the exact digest comparison.

This check is safe to repeat because verification performs no external effect.
It does not claim replay state, consume a budget, write a receipt, or contact a
provider.

## Where offline verification stops

An authorized verifier result is evidence for an outer runtime; it is not a
remote command. Production execution still requires channel policy, atomic
replay and budget claims, application policy, a closed profile projection, a
decision receipt, and an execution receipt.

If your service needs to perform an effect, do not bolt a generic HTTP request
onto this example. Use the product SDK and a qualified profile, or author and
qualify a new domain-specific profile.

## Continue

- [Verification model](/guides/verification-model)
- [Verify existing authority from TypeScript or Python](/guides/verify-authority)
- [Authority model](/guides/authority-model)
- [Protocol limits and identifiers](/reference/limits-encoding-identifiers)
