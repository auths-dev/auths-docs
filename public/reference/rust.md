# Rust facades and crate map

Rust exposes both the portable verifier and the lower-level building blocks
used to implement it. Most consumers should not assemble those crates
themselves. Start with the facade matching your job, then descend only when you
need explicit control over a boundary.

## Start with a facade

### `auths`

`auths` is the supported embedded core coordinate. It re-exports the
`auths-proof` facade while adding no I/O, provider, profile, custody, or runtime
behavior. Use it when an application wants one stable dependency for offline
Auths V1 verification.

### `auths-proof`

`auths-proof` exposes the bounded protocol engine and actionable result
projection. The common operation supplies three explicit byte inputs: proof,
canonical action, and trusted context. The result contains the three-way
verdict, stable code, stage, deterministic resource metrics, portable result,
and exact result CBOR.

Malformed untrusted proof input is an ordinary verification result. The Rust
`Result` error around the facade represents failure to encode or decode the
engine's own canonical result—not a denied proof.

The native typed operation is available for profile decoders that already hold
a validated canonical action and verifier context. The sealed verified action
has no public constructor.

### `auths-sdk`

`auths-sdk` is the idiomatic embedded authorization SDK. It helps an
integration construct explicit trusted contexts, call the kernel, and decode a
sealed verified action through a closed profile. It re-exports deliberately
selected authoring, custody, error, model, and profile surfaces.

It does not turn the Rust facade into a generic remote-action executor.
Durable replay state, credentials, provider gateways, receipts, and
reconciliation remain product or profile concerns.

## Offline verification example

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

The example is compiled as an external consumer against the pinned crate
artifacts. Its verification path performs no resolver, network, database,
filesystem, clock, or private-key I/O. `Indeterminate` remains non-authorizing
and may change only when the host supplies new trusted facts or exact support.

## Crates by responsibility

The following map explains why the crate groups exist without duplicating
every package name.

### Protocol model and codec

These crates own validated V1 types, deterministic CBOR, domain-separated
identifiers, canonical fixtures, and the three-input portable contract. Use
them when implementing a profile, adapter, independent encoding tool, or
protocol-level integration that cannot be expressed through the facade.

### Pure authority semantics

Authority, composition, assurance, registries, signature suites, and the
sealed verifier remain deterministic and effect-free. They decide attenuation,
plan satisfaction, evidence requirements, status, action binding, and stable
results from explicit inputs.

These crates must not acquire evidence, read a clock, call a provider, or own
mutable replay state.

### Authoring and custody ports

Authoring produces deterministic statements and external signing requests.
Private-key custody remains behind a separate port. This lets applications use
HSMs, KMS products, secure enclaves, or other signers without moving key
material into the protocol model.

Authoring can create a proposed proof; it cannot decide that its own output is
authorized.

### Principal and signature adapters

Principal-method adapters establish bounded control and assurance facts for
raw keys, DIDs, SPIFFE, WebAuthn, or HSM-attested identities. Signature suites
verify exact domain-separated signing input. Network acquisition and mutable
lifecycle observations remain outside these pure components.

### Profiles and product mechanisms

Profile crates own canonical application actions, typed verified-command
decoding, provider gateways, and effect-specific result meaning. Product
mechanisms own stateful concerns such as atomic reservation, replay, budgets,
receipts, custody integration, and recovery.

Each profile stays vertically cohesive. Similar-looking provider workflows do
not share a generic operation dispatcher unless multiple implemented domains
prove an identical mechanism through differential evidence.

### Exchange and transport

Exchange crates frame and move bounded proof material. A transport can
authenticate a peer or session, but successful delivery never upgrades an
invalid proof into authorization.

### Testkit and conformance

Testkit crates construct canonical positive and negative cases and certify
specific extension contracts. They are not production dependencies and cannot
become alternate sources of protocol truth.

> **Pinned reference request: rust-crate-map.**
> Product revision: `bbeb6547de33b66796aa14791bf6f047b5edb34c`.
> Declared sources: `Cargo.toml workspace members`, `architecture.toml`, `crate package metadata`, `public rustdoc`.
> Requested projection: crate,public purpose,layer,facade exposure,no_std status,rustdoc link; layer and responsibility.
> The current product snapshot does not carry a structured artifact for this table, so this Markdown projection does not invent one.

## Dependency direction

The monorepo is a layered collection of packages:

```text
core <- exchange <- product <- bindings
  ^         ^           ^          ^
  +---------+-----------+----------+--- demos
```

Dependencies point toward the offline core. A lower layer must not import a
higher layer to obtain a convenient type. Introduce a narrow port or move the
minimal domain type to the lowest layer that can own it without importing I/O
or policy.

For a new integration, begin with a cohesive vertical profile in the product
layer. Extract shared mechanisms only after independent implementations prove
that inputs, outputs, limits, errors, state, and receipt meaning are identical.

## Result handling

Match every `Verdict`:

- `Authorized` allows progression only through the exact verified action and
  outer runtime gates.
- `Denied` is stable for identical inputs; correct the action or authority.
- `Indeterminate` is non-executable; supply new trusted facts or exact support
  before verifying again.

Use the stable code and stage for machine behavior. The non-sensitive
explanation is suitable for operator guidance, but it is not a substitute for
the typed result.

## Exhaustive API reference

> **Pinned reference request: rust-public-api.**
> Product revision: `bbeb6547de33b66796aa14791bf6f047b5edb34c`.
> Declared sources: `cargo rustdoc JSON for auths,auths-proof,auths-sdk`, `pinned crate artifact metadata`.
> Requested projection: items,signatures,errors,feature flags,security docs,rustdoc links; facade then module.
> The current product snapshot does not carry a structured artifact for this table, so this Markdown projection does not invent one.
