# Reference

Use this section when you need the exact public surface or protocol contract.
If you are still deciding how Auths fits your application, begin with a guide;
the reference assumes you already know whether you are authenticating an
identity, verifying authority, or executing through a closed profile.

## Choose the boundary you are implementing

| You need to… | Start here |
| --- | --- |
| Build an application workflow in Node or a browser | [TypeScript SDK](/reference/typescript) |
| Build an application workflow in Python | [Python SDK](/reference/python) |
| Embed deterministic verification in Rust | [Rust facades and crates](/reference/rust) |
| Handle an authorization or runtime outcome safely | [Decisions, errors, and safe responses](/reference/decisions-errors) |
| Supply identity, lifecycle, or assurance facts | [Evidence, status, assurance, and registries](/reference/evidence-status-assurance) |
| Implement or review the wire contract | [Limits, encoding, and identifiers](/reference/limits-encoding-identifiers) |
| Select or qualify a principal-control method | [Principal adapters](/reference/principal-adapters) |
| Compare another implementation with Auths V1 | [Conformance and independent implementations](/reference/conformance) |

## What the reference promises

Every generated value identifies the pinned Auths product revision and the
artifact it describes. SDK declarations come from the packed npm package or
installed wheel. Stable codes and protocol tables come from normative core
inputs. Example output appears only when the product runner captured it.

Repository-local evidence is not a publication, production-readiness, or
security-audit claim. Auths is prelaunch and pre-audit.

## One verifier, several product boundaries

The portable operation accepts three byte inputs—a proof bundle, a canonical
action, and a trusted context—and returns a canonical verification result.
The core is deterministic and effect-free. Replay state, budgets, credentials,
provider calls, receipts, and recovery belong to outer product layers.

That separation explains why the SDK reference has more than one entry point:
identity can be used without authority, verification can be used without
effects, and execution is available only through a closed profile and runtime.
