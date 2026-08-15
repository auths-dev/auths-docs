# Conformance and independent implementations

Auths has several kinds of evidence, and they answer different questions. A
matching file digest is not semantic verification. Agreement between three
implementations is not a proof that all three are correct. A formal model is
not an independent security audit.

Use this page to select the evidence appropriate to the claim you are making.

## The normative V1 corpus

The canonical fixture manifest indexes exact proof bundles, canonical actions,
trusted contexts, and expected verification results. Each entry records file
digests, the expected stage and stable code, applicable protocol identifiers,
assurance reports, and resource/work totals.

Fixtures cover successful, denied, indeterminate, malformed, boundary, status,
and related protocol cases. The inventory below projects its counts and
classifications directly from the pinned manifest.

### Pinned conformance evidence

Product revision: `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

- Canonical fixtures: 102
- Fixture classes: denied (48), indeterminate (9), invalid (23), status (2), valid (20)
- Adversarial mutations: 5
- Formal outcomes: 4
- Formal theorems: 27

Normative `.cbor` bytes are not rewritten during an ordinary test run. An
explicit reviewed wire-update operation is the only path that can replace
them. Routine tests compare against the checked-in bytes and fail on drift.

## Five distinct evidence levels

### 1. Byte equivalence

A corpus auditor independently parses one complete deterministic-CBOR item and
recomputes artifact digests. It can prove that two implementations received
and interpreted the same canonical byte structure. It does not prove that they
made the correct authority decision.

### 2. Semantic equivalence

An implementation independently executes the V1 verification stages and
emits a normalized projection. Cross-language checks compare the decision,
stable code, identifiers, authorized branches, and assurance report.

Agreement is strong regression and interoperability evidence. It is still
possible for implementations to share a mistaken reading of the
specification, especially if one copied another.

### 3. Adversarial, property, and fuzz evidence

Mutation tests alter valid inputs through operations such as truncation,
required-field removal, replacement, duplication, or bit changes and require
bounded fail-closed behavior. Property tests explore invariants such as
attenuation, checked arithmetic, deterministic selection, and state-machine
transitions. Fuzzing explores parser and verification behavior over inputs not
enumerated in the canonical corpus.

These techniques find classes of implementation defects; none proves the
absence of all defects.

### 4. Formal refinement evidence

Formal artifacts state and check mathematical properties of stable pure
semantics. The strongest claim requires a link from shipping Rust predicates
and representation invariants to the formal model. A separately written model
can improve understanding without proving that the production implementation
refines it.

Provider networks remain explicit nondeterministic boundaries. Formal work can
reason about allowed commands, recorded outcomes, observations, and
reconciliation, but cannot assume a remote provider behaves atomically.

### 5. Independent security review

An external security assessment evaluates assumptions, design, implementation,
and operational boundaries using a process independent of the project. Corpus,
fuzz, differential, and formal gates are valuable engineering evidence, but
they are not an independent security audit. Auths is currently pre-audit.

## Independent Go and TypeScript verifiers

The independent Go and TypeScript implementations must not call the Rust
verifier, load its WebAssembly build, or copy expected verdicts from the
manifest. Each independently audits deterministic CBOR and implements target
V1 semantics.

The cross-language gate compares both implementations with the Rust verifier
on the canonical corpus. It requires exact artifact-digest agreement and
semantic agreement on a normalized projection. Keeping expected verdicts out
of the independent implementations is essential: otherwise the check would
only prove that each program can repeat the fixture manifest.

### Cross-language journey evidence

Source: [`bindings/customer-journey-matrix-v1.json`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/customer-journey-matrix-v1.json) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

- Semantic owner: Rust
- TypeScript public symbols: 193
- Python public symbols: 159
- Maintained TypeScript recipes: 5
- Maintained Python recipes: 5
- Registered journeys: 10

## What a conforming implementation must preserve

A V1 implementation must agree on more than an `authorized` boolean. It must
preserve:

- deterministic decoding and rejection of non-canonical input;
- bounded bytes, objects, nesting, signatures, and adapter work;
- exact graph resolution and content identifiers;
- principal-control, signature, status, assurance, and registry behavior;
- authority attenuation and composition semantics;
- canonical action binding;
- deterministic first-failure stage and stable code;
- authorized branches and assurance satisfactions;
- resource and work accounting; and
- exact canonical result encoding where the portable boundary requires it.

Execution, replay databases, live evidence acquisition, credentials, and
provider reconciliation remain outside the portable verifier corpus. They
need separate product and profile conformance suites.

## Reading an evidence badge

Read every evidence label as a precise, bounded claim:

| Label | Appropriate meaning |
| --- | --- |
| Canonical fixture | Exact checked-in byte case with a normative expected result |
| Corpus-conformant | Implementation agrees with the complete pinned corpus |
| Cross-language differential | Named implementations agree on the normalized semantic projection |
| Property tested | The named invariant was exercised over generated inputs within the stated bounds |
| Fuzzed | The named target completed the stated fuzz campaign without a detected failure |
| Formally checked | The named theorem/model relationship was checked under stated assumptions |
| Independently audited | Use only for a completed outside assessment with a published scope |

Avoid a generic “verified” badge that erases these differences.

## Generated conformance status

### Pinned conformance evidence

Product revision: `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

- Canonical fixtures: 102
- Fixture classes: denied (48), indeterminate (9), invalid (23), status (2), valid (20)
- Adversarial mutations: 5
- Formal outcomes: 4
- Formal theorems: 27
