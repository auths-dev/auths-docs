# Verification is a sealed, deterministic pipeline

Auths verification takes three explicit inputs—proof bytes, canonical action
bytes, and trusted-context bytes—and produces a canonical result. The same
valid inputs and executable registry configuration must produce the same
verdict, primary stable code, commitments, assurance report, and bounded work
totals in every conforming implementation.

The verifier performs no network, filesystem, environment, clock, randomness,
database, private-key, replay, or provider operation. This makes its meaning
portable and its failures inspectable.

## The six stages

```text
proof + canonical action + trusted context
            |
            v
1. bounded decode
            |
            v
2. reference resolution
            |
            v
3. principal control
            |
            v
4. authority branches
            |
            v
5. plan evaluation
            |
            v
6. exact action binding
            |
            v
authorized | denied | indeterminate
```

Each successful stage produces a narrower typed value. Later code cannot
pretend that raw bytes already passed an earlier check.

### 1. Bounded decode

The decoder enforces size and collection limits before expensive work. It
rejects non-canonical CBOR, duplicate or invalid map keys, unsorted sets,
unknown critical fields, invalid UTF-8, trailing bytes, and overflowing
collections.

Representative stable failures include `malformed-proof`,
`non-canonical-proof`, and `resource-limit-exceeded`. A permissive fallback
decoder would change protocol meaning and is not allowed.

### 2. Reference resolution

The resolver recomputes identifiers for grants, actions, plans, evidence,
status, and attachments. It builds bounded indexes and rejects missing,
duplicate, mismatched, cyclic, ambiguous, or unused-critical references.

Failures such as `digest-mismatch`, `duplicate-object`, and
`missing-reference` stop the entire proof structure. No signature or provider
work can repair an incoherent graph.

### 3. Principal control

For each signed statement, the verifier selects exactly one accepted principal
method and signature suite, reserves their maximum work, verifies the
domain-separated signature, evaluates method-specific control, and requires
the adapter's consumed evidence IDs to match the signed binding exactly.

Invalid supplied evidence is denied—for example `invalid-signature` or
`verification-method-mismatch`. A required but unavailable method or evidence
is indeterminate—for example `unsupported-principal-method` or
`missing-principal-evidence`.

Adapters return bounded facts and assurance claims. They cannot manufacture
authority results.

### 4. Authority branches

Each plan leaf is checked from a local trust anchor through its exact grant
chain to the terminal actor. Profile, permissions, resources, audiences,
validity, body constraints, budgets, status, assurance, delegation depth, and
critical extensions must remain within their ceilings.

Common failures include `untrusted-root`, `broken-grant-chain`,
`delegation-expanded`, `permission-not-granted`, and
`action-constraint-mismatch`.

### 5. Plan evaluation

The verifier recomputes the plan identity, confirms every branch binds the
same action meaning, evaluates bounded `Proof`, `AllOf`, `AnyOf`, and `KOfN`
composition, then applies the verifier's independent required quorum and
diversity constraints.

Evaluation order is canonical. Even when one branch already satisfies an
`AnyOf`, the verifier does not skip remaining branches for resource accounting.
`plan-action-mismatch` and `composition-requirement-not-met` are denied
outcomes.

### 6. Exact action binding

Finally, the verifier selects the exact profile/version and compares canonical
body, media type, capability, resource, requested budget, audience, challenge,
validity, actor, terminal grant, plan, channel requirement, attachments, and
profile policy.

Only this stage can privately construct `VerifiedAction`. It has no public
constructor. Representative failures include `action-body-mismatch`,
`audience-mismatch`, `challenge-mismatch`, `action-outside-validity`, and
`attachment-digest-mismatch`.

## Three diagnostics, one execution rule

`Authorized` means every required proof and action-binding check passed.
`Denied` means available facts establish invalidity or insufficient authority.
`Indeterminate` means a required trustworthy fact or implementation was not
available.

The execution rule is binary: only authorized may continue. An indeterminate
result is not a probabilistic allow. It is a precise request for missing trust
input.

Stable first-failure ordering makes languages and receipts agree on one
primary diagnostic. It does not claim resistance to every timing or
side-channel observation.

## The outer gates are deliberately separate

After authorization, the product runtime still requires:

```text
authorized action
AND fresh status policy
AND channel policy
AND atomic replay claim
AND stateful budget claim
AND local application policy
= executable action
```

The runtime decodes a domain command from the sealed verified action, writes a
decision receipt, executes through the profile gateway, and writes an
execution receipt. None of the outer facts may upgrade a denied or
indeterminate verifier result.

Because replay and provider outcomes live outside the kernel, repeating pure
verification is safe. Repeating provider execution may not be.

## Work a simple mutation example

Start with a proof that authorizes canonical action `A`. Verify it against
trusted context `C`; the result is authorized. Flip one byte in the action to
produce `A′` while keeping the proof and context unchanged.

If `A′` is no longer valid canonical input, bounded decode rejects it. If it is
valid but has different meaning, exact action binding denies it. There is no
path where signature validity over the original envelope authorizes the
mutated action.

You can run that exact cross-language check in
[Verify existing authority](/guides/verify-authority).

## Production implications

Pin the verifier ABI and accepted registries. Bind required and executed
configuration commitments. Acquire live status or identity evidence outside
the kernel and supply bounded snapshots. Set resource limits before parsing
hostile input. Handle every result variant exhaustively and keep protocol bytes
out of ordinary logs.

Auths is prelaunch and pre-audit. Deterministic fixtures, differential
bindings, fuzzing, and formal work strengthen the implementation claim; they
do not substitute for an independent security audit.

## Continue

- [Verify existing authority](/guides/verify-authority)
- [Authority model](/guides/authority-model)
- [Execute one exact action](/guides/execute-exact-action)
- [Stable results and errors](/reference/decisions-errors)
