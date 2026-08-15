# Authority flows downward from local trust

Auths does not ask a global authority service whether a request is allowed. A
verifier starts from its own scoped trust anchors, follows an exact chain of
signed grants, evaluates any authorization plan, and checks that the terminal
authority covers one canonical action.

The key invariant is simple:

> Every delegation edge may preserve or narrow authority. No edge may expand
> it.

This chapter explains the objects that make that invariant testable.

## Trust anchors are local policy

A trust anchor is configured by the verifier. It is not carried inside the
proof and cannot be added by the caller. An anchor names a principal and exact
control methods, then sets ceilings for profiles, permissions, resources,
audiences, validity, budget, delegation depth, assurance, and status policy.

This lets two verifiers evaluate the same proof under different local trust.
One may trust a Northstar operations root for `edge://northstar/eu-west-2`;
another may not. Adding a separate trust anchor does not authorize a chain that
cannot link to it.

## Grants transfer a bounded subset

A grant links an issuer to a subject and an exact parent. The first grant is
bounded by a local anchor. Every child is bounded by its parent.

Consider this worked chain:

| Dimension | Northstar anchor | Operations service | Report agent |
| --- | --- | --- | --- |
| Permission | publish, delete | publish, delete | publish only |
| Resource | all Northstar reports | weekly reports | report `2026-W33` |
| Audience | reporting gateway | reporting gateway | reporting gateway |
| Validity | 24 hours | 2 hours | 5 minutes |
| Uses | 100 | 10 | 1 |
| Delegation depth | 2 | 1 | 0 |

The agent grant is valid because each column is equal to or narrower than the
one before it. It cannot delete a report, switch to a different audience,
recover the parent's validity window, increase the use count, or delegate
again.

If any child field widens, verification returns a denied result such as
`delegation-expanded` before execution gates or provider entry.

## Exact action constraints bind application bytes

Permission and resource are not always enough. “Publish this report” and
“publish a changed report” might share both. V1 therefore includes a closed
action-constraint algebra:

- one exact canonical body digest;
- a bounded allowed set of body digests; or
- any body, where the profile and parent authority explicitly permit it.

An exact digest may attenuate an allowed set that contains it, and either may
attenuate `AnyBody`. The opposite direction is widening. Application callbacks
cannot redefine that order.

The profile is responsible for canonical application bytes. JSON that is
semantically “similar” but byte-distinct is not assumed equivalent unless the
profile's canonicalization makes it so before signing and verification.

## The action envelope connects authority to intent

A signed action envelope binds more than a payload digest. It includes the
profile and version, media type, capability, resource, optional requested
budget, audience, challenge, validity, actor, terminal grant, plan identity,
channel requirement, attachments, and critical extensions.

The verifier compares the supplied canonical action with all of these fields.
The executor later consumes the command decoded from `VerifiedAction`, never a
lookalike request supplied alongside it.

## Authorization plans

Some operations require more than one proof branch. V1 provides bounded:

- `Proof` for one branch;
- `AllOf` for every child;
- `AnyOf` for at least one child; and
- `KOfN` for a threshold.

Every satisfied branch must bind the same canonical action meaning and plan.
A proof-carried plan is still not the verifier's local policy. The trusted
context supplies a separate composition requirement that can pin the plan and
require branch count, distinct actors, or distinct trust roots.

For example, a two-company remediation may use `AllOf` with one Northstar
branch and one EdgeShield branch. Local policy can require two distinct actors
and two distinct roots. Two signatures from the same root cannot satisfy that
diversity merely because they occupy different proof references.

## Status and assurance stay role-specific

Principal status and grant status are separate signed facts. Current control,
historical control, statement existence, freshness, and revocation are not
interchangeable. A newer revocation cannot be ignored in favor of an older
active statement.

Assurance applies to roles in the chain. A strong terminal actor does not
repair insufficient assurance for the root or an intermediate delegator.
Adapters establish the bounded evidence; they cannot decide that the chain is
authorized.

## Critical extensions do not disappear

The first grant may establish a critical-extension set. In V1, every child
must preserve that complete canonical set byte for byte unless a standardized,
versioned attenuation algebra says otherwise. An agent cannot omit an
extension it does not understand and continue under a weaker interpretation.

Unknown required extensions fail closed.

## What authority does not include

Proof authority does not count prior uses, reserve a shared budget, establish a
live channel, or execute the effect. Those are stateful execution-plane gates.
An authorized action must still pass freshness, channel, replay, budget, and
application policy before a profile can create an executable command.

That distinction makes offline verification repeatable. It also prevents an
old authorized result from becoming a reusable execution token.

## Failure cases to recognize

| Change | Result | Provider reachable? |
| --- | --- | ---: |
| Child adds a permission | denied: delegation expanded | no |
| Action body differs from the signed digest | denied: action body mismatch | no |
| Required status is missing | indeterminate | no |
| Grant is explicitly revoked | denied | no |
| Required profile is unavailable | indeterminate | no |
| Exact execution identity already completed | exact replay at outer runtime | no new entry |

## Continue

- [Delegate to an agent](/guides/delegate-agent)
- [Approvals and ordered plans](/guides/approvals-and-ordered-plans)
- [Verification model](/guides/verification-model)
- [Protocol limits and identifiers](/reference/limits-encoding-identifiers)
