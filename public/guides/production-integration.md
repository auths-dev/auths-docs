# Turn the development workflow into an honest production boundary

The high-level SDK makes the first integration small on purpose. Its
development composition uses ephemeral keys and in-memory state. Production is
not a flag that makes those mechanisms durable; it is a set of explicit
substitutions around the same verified core.

Auths is prelaunch and pre-audit. The repository contains production-shaped
mechanisms and references, not a claim that a hosted production service is
available or independently reviewed.

## Begin with an effect inventory

For each operation, write down:

- exact application action and canonical body;
- profile and version;
- permission, resource, audience, validity, uses, and budgets;
- identity, status, and assurance facts required;
- signer and approval custody;
- atomic reservation scope;
- least-privilege provider credential;
- irreversible provider entry point;
- possible provider outcomes and reconciliation evidence; and
- decision, execution, and disclosure retention.

If two effects require different evidence, credential scopes, provider
commands, obligations, or reconciliation, treat them as separate profiles.

## Replace the development mechanisms

### Durable state

Use an atomic reservation store that distinguishes new execution, exact
replay, and conflicting reuse in one transaction across your deployment
scope. A single-process SQLite or JSON store can be a useful reference but does
not prove multi-host coordination.

Test concurrency, crash-before-delivery, crash-after-delivery, restart, and
reconciliation. If the store is unavailable, fail before entering the
provider.

### Custody

Use a signer backed by an HSM, KMS, WebAuthn authenticator, or another
appropriate non-exporting boundary. The signer receives a bounded signing
request and must return the matching request identity, transaction digest,
signature, and control evidence. It must not canonicalize new Auths objects or
broaden the requested authority.

### Closed profile and provider gateway

Use a qualified profile for the exact domain. Keep endpoints, headers,
credentials, generic HTTP methods, SQL text, manifests, and provider-specific
commands out of the public request. The gateway derives one allowed provider
operation from the opaque verified command.

Acquire the narrow credential only after authorization and durable
reservation. Re-read critical provider state when the profile requires it.

### Evidence and live acquisition

Keep network resolution outside deterministic verification. Resolver and
status adapters return bounded bytes with provenance, version, fetch time, and
expiry. The trusted context commits to the exact executable adapter and
registry configuration.

### Receipts and disclosure

Persist decision and execution receipts according to policy. Store sensitive
canonical action or provider evidence separately and encrypted when it must be
recoverable. Authorize summary and full views independently of receipt
signature verification.

## Make uncertainty operational

Your provider adapter must classify whether an effect was definitely not
attempted, completed, rejected, or possibly applied. An ambiguous result stays
`outcome-unknown` until domain-specific reconciliation produces trustworthy
observation.

Do not secretly retry signers, approval providers, stores, or gateways. The
application owns backoff and escalation based on the SDK's retry class and
effect state.

## Observe without leaking

Useful telemetry includes bounded operation/profile identities, result class,
stable code, stage, commitments, latency, work totals, retry class, and
correlation identity. Exclude credentials, keys, signatures, proof bytes,
canonical application bodies, provider response bodies, and uncontrolled
high-cardinality values.

Telemetry exporter failure must not turn a denial into authorization or change
an execution result.

## Release and support gate

Before launch:

1. Pin the SDK artifact, lockfile, ABI, runtime contract, profile, and adapters.
2. Run installed-artifact and adapter conformance against exactly what ships.
3. Validate TypeScript and Python parity where both are supported.
4. Exercise hostile inputs, concurrency, crash, recovery, and secret-scanning
   paths.
5. Establish monitoring, on-call ownership, key recovery, receipt retention,
   and incident procedures.
6. Obtain independent security review appropriate to the effect's consequence.

Auths does not promise remote exactly-once execution, instantaneous global
revocation, or atomicity between your transaction and a provider. A production
integration must expose and manage those limits.

## Continue

- [Build and qualify adapters](/guides/adapter-authoring)
- [Replay and provider uncertainty](/guides/replay-recovery-and-provider-unknown)
- [Receipts and disclosure](/guides/receipts-and-disclosure)
- [Runtime results and recovery reference](/reference/decisions-errors)
