# Give software authority for one exact action

Auths is an open protocol and SDK for **proof-carrying, bounded machine
authority**. It answers a question that ordinary authentication leaves open:

> This caller is who it claims to be—but may it perform this exact action,
> against this resource, under these limits, right now?

Imagine a reporting agent that may publish the weekly report but may not delete
it. An identity provider can establish which agent connected. A signed request
can establish that the request was not changed in transit. An approval system
can establish that somebody approved a proposal. None of those facts alone
proves that authority flowed from a trusted root to this agent without becoming
broader along the way.

Auths carries that proof with the action. A verifier checks it locally against
explicit trust, status, assurance, and configuration inputs. A product runtime
then applies replay protection and other stateful gates before a closed profile
can construct the provider command.

## The useful distinction: identity is not authority

Identity answers **who controls this key or account?** Authority answers **what
may that principal do?** Keeping those questions separate lets an application
use OIDC, SPIFFE, raw keys, WebAuthn, or another supported identity method
without making any one identity provider the universal owner of permission.

The same separation applies to transport. HTTPS, a queue, or Iroh may carry an
Auths proof. Successful delivery does not improve the proof and cannot turn a
denial into authorization.

## Four planes, one enforcement boundary

Auths separates responsibilities that are often collapsed into a single
middleware decision:

| Plane | What it establishes | What it cannot do alone |
| --- | --- | --- |
| Proof | Trust anchors, grants, plans, and exact action binding | Read live systems or execute an effect |
| Evidence | Principal control, signatures, status, freshness, assurance | Mint authority or commands |
| Execution | Replay, budgets, local policy, reservation, provider execution | Upgrade a denied or indeterminate proof |
| Control | Authoring, custody, configuration, receipts, observability | Bypass the proof or execution boundary |

This is not ceremony. It prevents a convenient outer fact—such as a valid JWT
or successful mTLS handshake—from silently becoming permission.

## From hostile bytes to a verified action

The offline kernel moves through typed stages:

```text
untrusted bytes
  -> DecodedProof
  -> ResolvedProof
  -> ControlVerifiedProof
  -> VerifiedAuthority
  -> VerifiedAction
```

It accepts exactly three language-neutral inputs: proof bytes, canonical action
bytes, and a trusted verifier context. It performs no networking, filesystem
access, clock reads, database writes, private-key operations, or provider
calls. Every changing fact—including evaluation time and accepted adapters—is
an explicit input.

An authorized result is still not permission to call an arbitrary URL. The
runtime must claim replay and budget state, apply local policy, and pass the
verified action into a closed profile. The profile, not the untrusted request,
constructs the provider command.

## What fails closed

Auths distinguishes three proof outcomes:

- **Authorized:** the proof and exact action satisfy all required facts.
- **Denied:** available facts establish that the request is invalid or outside
  authority.
- **Indeterminate:** a required trustworthy fact could not be established.

Only the first outcome may proceed to the outer execution gates. A missing
status record does not become a soft success. A valid signature over different
bytes does not become “close enough.” An unknown adapter, unsupported profile,
oversized proof, widened delegation, or mismatched verifier configuration
cannot reach a provider.

## What Auths deliberately does not own

Auths does not replace your identity provider, transport, database, KMS, policy
engine, or cloud API. It composes with them. It also does not claim remote
exactly-once execution, instantaneous revocation, or atomicity across a local
database and a remote provider.

The development SDK composition uses ephemeral keys and in-memory state. It is
for learning and local integration, not production durability. Auths is
currently **prelaunch and pre-audit**; repository conformance and formal
evidence are not an independent security review.

## Choose your first path

- To protect one real application operation, start with the
  [TypeScript quickstart](/start/typescript) or
  [Python quickstart](/start/python).
- To evaluate proofs without execution, use
  [Rust offline verification](/start/rust-offline-verification) or
  [Verify existing authority](/guides/verify-authority).
- To understand the protocol model first, read
  [Authority](/guides/authority-model) and
  [Verification](/guides/verification-model).
