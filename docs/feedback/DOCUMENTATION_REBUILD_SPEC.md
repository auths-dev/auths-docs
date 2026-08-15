# Auths documentation rebuild specification

## Status

Implementation specification for a clean rebuild of `auths-docs`.

This document is deliberately self-contained. It is written for an implementation agent with no prior conversation context. Read it completely before changing files.

## Mission

Rebuild the Auths documentation so a developer can:

1. understand what Auths does and does not do;
2. run a real TypeScript, Python, or Rust workflow without filling in missing code;
3. adopt the high-level SDK without learning protocol internals first;
4. progressively descend into authority, verification, execution, receipts, adapters, canonical encoding, and conformance;
5. evaluate production requirements honestly; and
6. inspect complete, accurate API and protocol reference material.

The current site has a promising visual shell and an over-engineered content pipeline, but it is not an acceptable source of developer truth. This work is a clean replacement, not an incremental expansion of the current page graph.

## Repositories and authority

Workspace root:

```text
/Users/bordumb/workspace/repositories/auths-proof-base
```

Documentation repository to change:

```text
/Users/bordumb/workspace/repositories/auths-proof-base/auths-docs
```

Product repository to inspect but not modify unless separately requested:

```text
/Users/bordumb/workspace/repositories/auths-proof-base/auths-proof
```

Before implementation:

1. Read `auths-proof/AGENTS.md` in full.
2. Read `auths-proof/docs/target-state/PROFILE_AND_DOMAIN_ABSTRACTION_BOUNDARY_PLAN.md` in full.
3. Check both repositories for uncommitted changes and preserve all unrelated user work.
4. Treat the current `auths-proof` checkout as the source of product truth.
5. Re-check every source line cited below before finalizing documentation. The line numbers in this specification identify the current checkout and may shift after product changes.

## Non-negotiable product truths

The rebuilt documentation must preserve these facts:

- Auths is an open protocol and SDK for proof-carrying, bounded machine authority. Source: `auths-proof/README.md:3`.
- The sealed core pipeline is `untrusted bytes -> DecodedProof -> ResolvedProof -> ControlVerifiedProof -> VerifiedAuthority -> VerifiedAction`. Source: `auths-proof/README.md:16-24`.
- The portable boundary is `verify_v1(proof_cbor, canonical_action_cbor, trusted_context_cbor) -> verification_result_cbor`. Source: `auths-proof/README.md:27-32` and `auths-proof/core/spec/v1/verification-algorithm.md:108-134`.
- Core verification is deterministic and effect-free. Network, filesystem, clocks, databases, replay state, budgets, custody, and execution remain outside the kernel. Source: `auths-proof/core/spec/v1/protocol.md:9-19` and `auths-proof/core/spec/v1/verification-algorithm.md:136-150`.
- Identity, successful transport, signature validity, evidence presence, and approval are not independently authorization.
- Authority may be preserved or narrowed through delegation and must never be amplified. Source: `auths-proof/core/spec/v1/protocol.md:65-85`.
- `Denied` and `Indeterminate` are distinct but both non-executable. Source: `auths-proof/core/spec/v1/protocol.md:173-216` and `auths-proof/core/spec/v1/error-codes.md:12-77`.
- Execution must use the verified canonical action or a closed profile projection, never an unverified lookalike request. Source: `auths-proof/core/spec/v1/protocol.md:133-151`.
- The repository is prelaunch and pre-audit. Source: `auths-proof/README.md:122-124`.
- The TypeScript package reports publication and promotion as blocked. Source: `auths-proof/bindings/typescript/README.md:96-106`.
- The development composition uses ephemeral keys and in-memory state and is not production durable. Source: `auths-proof/bindings/typescript/README.md:77-86` and `auths-proof/bindings/python/README.md:76-85`.
- The currently qualified public profile in the binding topology is `auths.mcp/1`. Source: `auths-proof/bindings/public-topology-v1.json:30-31`.

Do not soften, omit, or bury these statements.

## Definition of success

The rebuild is successful when an unfamiliar developer can complete these tasks from the published documentation alone:

1. Install the TypeScript or Python SDK and execute one allowed MCP tool.
2. Observe that an undeclared tool is denied before the provider is called.
3. Delegate narrower authority and observe exact replay and widening denial.
4. Verify an existing proof without receiving an execution capability.
5. Understand the difference between denial, indeterminacy, provider uncertainty, and exact replay.
6. Understand what must change before a development composition is production-ready.
7. Find the exact public API surface for their language.
8. Find the protocol algorithm, stable codes, registries, limits, adapters, and canonical format.
9. Choose a real demo based on the security or integration question it answers.

Success is measured by runnable tasks and accurate answers, not page count, schema coverage, semantic identity count, or generated file count.

## Clean-break teardown

### Principle

Remove machinery that constrains the new documentation around the current low-quality content model. Do not preserve it for compatibility. Auths is prelaunch, and the documentation should make a direct cutover to one coherent implementation.

### Remove

Delete or replace all of the following:

1. `auths-docs/schemas/`
   - Remove the page, topic, tour, runbook, and documentation contract schemas.
   - Do not replace them with another elaborate content DSL.

2. Fixture product contracts:
   - `auths-docs/contracts/product-contract.fixture.json`
   - `auths-docs/contracts/docs-bundle.fixture.json`
   - The latter currently carries a zero source commit at `docs-bundle.fixture.json:4`; it must never be presented as release provenance.

3. Schema-shaped page generation and templating:
   - `auths-docs/content/page-builders.ts`
   - `auths-docs/content/pages.json`
   - `auths-docs/content/*-pages.json`
   - `auths-docs/content/*-pages.ts`
   - `auths-docs/content/topic-landings.json`
   - `auths-docs/content/tours.json`
   - `auths-docs/content/runbooks.json`
   - `auths-docs/content/adoption-pages.json`
   - `auths-docs/content/agent-integration-pages.json`

   The current builder repeats labels such as “Run the qualified path” (`content/page-builders.ts:26`) and forces dozens of pages into identical shells. The new system must allow each page to use the structure its reader job needs.

4. Fixture-backed content graph code:
   - `auths-docs/app/lib/content-graph.ts`, which imports the fixture contract at line 13.
   - Any graph, route, or provenance code whose only purpose is satisfying the removed schemas.

5. Misleading reference generation:
   - `auths-docs/tools/render-markdown/generate-sdk-reference.mjs`
   - It imports a fixture at line 4 and emits only an operation identity at line 28.
   - `auths-docs/app/components/SdkReference.tsx` currently hardcodes the reference inventory at line 37 and fabricated result projections beginning at lines 77, 117, 164, 203, and 242.

6. Ceremonial example qualification:
   - Replace `auths-docs/tools/qualify-examples/check.mjs`.
   - Its current checks only prove that source strings are non-empty (`auths-docs/tools/qualify-examples/check.mjs:20` and `auths-docs/tools/qualify-examples/check.mjs:43`) and that a JSON outcome contains an expected label (`auths-docs/tools/qualify-examples/check.mjs:23`).
   - Remove hardcoded seven-quickstart assertions at `auths-docs/tools/qualify-examples/check.mjs:26`.

7. Fabricated quickstart generation:
   - Replace `auths-docs/examples/quickstarts.ts`.
   - It currently emits the nonexistent stable code `action_mismatch` at line 28, uses undefined `canonicalInput` at line 123, and undefined `prohibitedAction` at line 139.
   - Replace `auths-docs/app/components/QuickstartPage.tsx` result fabrication at lines 28-29.
   - Remove or correct the “Download exact project” claim at line 36. A JSON snippet manifest is not a project.

8. Generated public Markdown that is merely an output of the removed system.
   - Delete and regenerate it from the new authored content.
   - Do not hand-preserve old pages simply to avoid broken routes.

9. Tests that assert only the presence of marketing strings, schema identities, page counts, or fixture digests.
   - Replace them with task, link, rendering, accessibility, source-accuracy, and executable-example tests.

### Keep only after review

The agent may reuse small presentational components if they remain useful after the content model is removed:

- syntax highlighting;
- copy buttons;
- synchronized language tabs;
- search dialog;
- header, footer, and responsive shell;
- basic code/result panels.

Reuse is not required. Do not let an existing component dictate page structure.

### New content architecture

Use ordinary Markdown or MDX files as the primary source. Keep metadata minimal:

```yaml
title: Execute one exact action
description: Protect one MCP tool and prove an undeclared tool never reaches the provider.
order: 10
status: prelaunch
```

Only `title` and `description` are required. `order` and `status` are optional. Do not require semantic page identities, provenance blocks, declared fact dependencies, scenario identities, depth enums, owner enums, or rigid section arrays.

Use one simple navigation file or directory ordering. The navigation representation must be understandable without reading a schema implementation.

## Target information architecture

Use four primary destinations:

```text
Home
├── Start
│   ├── TypeScript quickstart
│   ├── Python quickstart
│   ├── Rust offline verification
│   └── Choose an integration path
├── Guides
│   ├── Authenticate identity
│   ├── Verify existing authority
│   ├── Execute one exact action
│   ├── Delegate to an agent
│   ├── Approvals and ordered plans
│   ├── Replay, recovery, and reconciliation
│   ├── Receipts and disclosure
│   ├── Production integration
│   └── Build and qualify adapters
├── Examples
│   ├── Minimal and offline
│   ├── Agents and collaboration
│   ├── Infrastructure and data
│   ├── Payments
│   └── Identity and transport
└── Reference
    ├── TypeScript SDK
    ├── Python SDK
    ├── Rust crates and facade
    ├── Protocol V1
    ├── Verification algorithm
    ├── Stable results and errors
    ├── Registries and adapters
    ├── Limits and canonical encoding
    └── Conformance and fixtures
```

Do not create separate top-level product universes for Agents, Identity, Authority, Operations, Assurance, and Developers. Those are subjects and reader journeys beneath the four destinations, not seven competing starting points.

Target initial size: approximately 25-35 substantive pages. Add a page only when it owns a distinct reader job. Prefer one complete page over five 150-word fragments.

## UX specification

### Design character

The site should feel calm, exact, and practical. “Stripe-like” means:

- outcome first;
- runnable code immediately available;
- excellent typography and spacing;
- exhaustive reference when requested;
- clear next steps;
- restrained visual decoration;
- progressive disclosure through links and page hierarchy;
- precise status, error, and availability labels.

It does not mean copying Stripe colors, manufacturing API examples, or presenting a terminal/dashboard aesthetic without substance.

### Homepage

```text
+------------------------------------------------------------------+
| Auths Docs                 Start  Guides  Examples  Reference     |
|                                              Search     GitHub    |
|------------------------------------------------------------------|
| PRELAUNCH · PRE-AUDIT                                            |
|                                                                  |
| Give software authority for one exact action.                    |
| Auths verifies bounded authority, executes through a closed      |
| profile, and leaves a verifiable receipt.                        |
|                                                                  |
| [TypeScript quickstart] [Python quickstart] [Understand Auths]    |
|                                                                  |
| Choose your path                                                 |
| [Execute an action] [Verify only] [Delegate to an agent]         |
|                                                                  |
| What Auths does not do                                           |
| Identity, transport, a signature, or approval alone is not       |
| authorization. Development mode is not production durable.      |
+------------------------------------------------------------------+
```

Requirements:

- Display `prelaunch`, `pre-audit`, and publication status above the fold.
- Do not use a fictional “live authority” projection.
- Do not display fabricated digests, countdowns, actors, receipt IDs, or verification badges.
- Use real code or no code.
- Keep the hero to one screen at common laptop widths.

### Guide page

```text
+----------------------+-------------------------------------------+
| Guides               | Execute one exact action                  |
| - Verify              |                                          |
| - Execute [active]    | What you will build                      |
| - Delegate            | Install                                  |
| - Plans               | [TypeScript] [Python]                    |
| - Recovery            | real, complete, copyable code            |
|                       |                                          |
|                       | Expected result                          |
|                       | Failure to try                           |
|                       | What Auths enforced                      |
|                       | Production changes                       |
|                       | Next: delegation / reference             |
+----------------------+-------------------------------------------+
```

Every high-level guide must contain:

1. the concrete outcome;
2. prerequisites and exact install command;
3. complete imports and setup;
4. one runnable happy path;
5. expected output copied from an actual run;
6. one meaningful fail-closed path;
7. an explanation of the protected boundary;
8. production differences;
9. links to the exact public symbols used; and
10. links to deeper concepts.

### Reference page

```text
+----------------------+-------------------------------------------+
| TypeScript SDK       | Auths.execute                             |
| Search symbols       | Execute one action or ordered plan.       |
| Root                 |                                           |
| Identity             | Signature / overloads                    |
| Verify               | Parameters                               |
| Profiles             | Result variants                          |
| Integrations         | Errors and recovery                      |
| Framework            | Security notes                           |
| Testkit              | Minimal example                          |
+----------------------+-------------------------------------------+
```

Reference requirements:

- Use the real public package/module topology.
- Document symbols, not only five conceptual verbs.
- Include exact signatures, parameter types, result variants, lifecycle ownership, exceptions/errors, security constraints, and examples.
- Search and filtering must operate on actual symbols.
- Reference pages may be generated, but only from installed artifacts or checked-in public API declarations—not fixtures invented in `auths-docs`.

### Visual system

- Retain the warm paper/ink/green direction if desired, but reduce oversized headings and unused whitespace.
- Main article measure: approximately 720-800px.
- Code may use a wider two-column layout only where it materially helps comparison.
- Desktop header navigation must not collide at 1280px.
- Mobile must preserve content order, language selection, code scrolling, and navigation access.
- Do not show internal publishing labels such as `Editorial`, semantic page IDs, contract digests, or scenario IDs in the primary reading flow.
- Show source provenance only in a quiet “Source and verification” footer when it is useful.
- Color must never be the only distinction between authorized, denied, indeterminate, recoverable, and failed.

## Content specification and source map

The following pages are required. Each source note points to the current `auths-proof` checkout.

### 1. Product overview: “What is Auths?”

Purpose: explain the product in plain language before protocol vocabulary.

Required content:

- the core claim;
- why exact action binding matters;
- identity versus authority;
- the four planes;
- the sealed path from bytes to verified action;
- what remains outside the kernel;
- prelaunch and pre-audit status.

Sources:

- `auths-proof/README.md:3-41` — product claim, pipeline, portable boundary, and explicit verifier inputs.
- `auths-proof/core/spec/v1/protocol.md:21-44` — proof, evidence, execution, and control planes.
- `auths-proof/core/spec/v1/protocol.md:173-216` — decisions and outer execution gates.
- `auths-proof/README.md:122-124` — prelaunch and pre-audit warning.

### 2. TypeScript quickstart

Base this page on the maintained recipe, not the current `auths-docs` REST snippets.

Sources:

- `auths-proof/bindings/recipes/typescript/03-execute-exact-action.ts:1-32` — complete imports, provider, allowed execution, receipt verification, denial, provider-call assertion, and cleanup.
- `auths-proof/bindings/typescript/README.md:48-63` — public entry points.
- `auths-proof/bindings/typescript/src/integrations.ts:115-141` — development and production compositions.
- `auths-proof/bindings/typescript/src/profiles/mcp/index.ts:435-466` — `mcp`, development provider, authority, and action constructors.
- `auths-proof/bindings/typescript/src/product.ts:44-124` — result shapes and execution references.
- `auths-proof/bindings/typescript/src/product.ts:128-181` — `Auths` execute, resume, and delegate surface.

The quickstart must show the real imports from `/verify`, `/integrations`, and `/profiles`. Do not import these from the package root.

### 3. Python quickstart

Sources:

- `auths-proof/bindings/recipes/python/03_execute_exact_action.py:1-50` — maintained workflow.
- Correct the recipe’s current receipt import if the product public API still places it under `auths.verify`; verify against `auths-proof/bindings/python/api/public-api.txt:40-77` before publishing.
- `auths-proof/bindings/python/README.md:40-55` — public module topology.
- `auths-proof/bindings/python/README.md:70-88` — resource ownership, production boundary, and doctor command.

### 4. Rust offline verification quickstart

This is the low-level first step. Do not pretend the Rust facade is the same API shape as the TypeScript/Python stateful product workflow.

Sources:

- `auths-proof/demos/offline-verification/README.md:1-14` — supported external-consumer example and run command.
- `auths-proof/core/crates/auths-proof/src/lib.rs:1-30` — `Engine::verify_cbor` example and exhaustive verdict handling.
- `auths-proof/core/crates/auths-proof/src/lib.rs:54-181` — engine, verdict, explanation, and result types.

### 5. Authenticate identity without authorization

Sources:

- `auths-proof/bindings/recipes/typescript/01-authenticate-identity.ts:1-38`.
- `auths-proof/bindings/recipes/python/01_authenticate_identity.py:1-57`.
- `auths-proof/bindings/typescript/README.md:65-69`.
- `auths-proof/bindings/python/README.md:58-62`.
- `auths-proof/core/crates/auths-identity/src/lib.rs:1-15` for the transport- and algorithm-independent boundary.

The page must explicitly say that successful identity authentication grants no capability and authorizes no effect.

### 6. Verify existing authority

Sources:

- `auths-proof/bindings/recipes/typescript/02-verify-authority.ts:1-23`.
- `auths-proof/bindings/recipes/python/02_verify_authority.py:1-34`.
- `auths-proof/bindings/typescript/README.md:71-75`.
- `auths-proof/bindings/python/README.md:64-68`.
- `auths-proof/core/crates/auths-verifier/src/lib.rs:888-989` for portable entry points.

Show the three byte inputs, authorized result, changed-action rejection, and why verification returns no effect-capable handle in the language bindings.

### 7. Delegate to an agent

Sources:

- `auths-proof/bindings/recipes/typescript/04-delegate-to-agent.ts:1-29`.
- `auths-proof/bindings/recipes/python/04_delegate_to_agent.py:1-58`.
- `auths-proof/core/crates/auths-author/src/lib.rs:439-625` — authority diffs and `plan_child_grant`.
- `auths-proof/core/spec/v1/protocol.md:65-85` — grant attenuation.

Explain narrow authority, expiry, exact replay, denial of broader tools, and why the provider call count remains one.

### 8. Approvals and ordered plans

Sources:

- `auths-proof/bindings/recipes/typescript/05-cross-organization-plan.ts:1-126`.
- `auths-proof/bindings/recipes/python/05_cross_organization_plan.py:1-160`.
- `auths-proof/core/spec/v1/protocol.md:108-131` — authorization plan semantics.
- `auths-proof/core/crates/auths-author/src/lib.rs:627-896` — plan builder and plan commitments.
- `auths-proof/core/crates/auths-composition/src/lib.rs:16-110` — three-valued branch evaluation.

Cover exact plan membership and order, threshold approval, partial completion, restart, reconciliation, and cross-language receipt verification.

### 9. Replay, recovery, and ambiguous provider outcomes

Sources:

- `auths-proof/bindings/typescript/src/product.ts:75-124` — sealed execution references and recovery results.
- `auths-proof/bindings/typescript/docs/errors-and-recovery.md:1-27` — retry classes and outcome handling; verify every named symbol against the current public API before reusing prose.
- `auths-proof/bindings/python/docs/INTEGRATION_RECIPES.md:13-20` — atomic reservation requirements.
- `auths-proof/demos/cross-company-incident-response/README.md:104-125` — attack lab and ambiguous provider cases.
- `auths-proof/demos/cross-company-incident-response/docs/architecture.md:53-66` — reserve, credential, provider, and reconciliation order.

Provide a decision table:

| Outcome | Provider may have been reached? | Safe next action |
|---|---:|---|
| denied | no | change request or authority |
| indeterminate | no | supply trustworthy missing facts |
| exact replay | already completed | return recorded result; do not re-enter provider |
| recoverable | possibly | resume the same execution reference |
| provider unknown | yes | reconcile; do not blindly retry |

### 10. Receipts and disclosure

Sources:

- `auths-proof/bindings/typescript/api/public-api.txt:58-95` — verification, receipt, inspection, and disclosure symbols.
- `auths-proof/bindings/python/api/public-api.txt:40-77` — Python receipt surface.
- `auths-proof/demos/cross-company-incident-response/README.md:142-164` — public, summary, and full views.
- `auths-proof/demos/cross-company-incident-response/docs/architecture.md:34-51` — disclosure boundary.

Explain decision versus execution receipts, integrity verification, inert inspection, commitment-only public views, authorized disclosure, and application responsibility for retention and access control.

### 11. Production integration

Sources:

- `auths-proof/bindings/typescript/README.md:77-94`.
- `auths-proof/bindings/python/README.md:70-88`.
- `auths-proof/bindings/typescript/docs/production-integration.md:1-27`; validate all symbols before reuse.
- `auths-proof/bindings/python/docs/INTEGRATION_RECIPES.md:3-44` — custody, atomic reservation, transport, qualified profiles, and composition.
- `auths-proof/bindings/typescript/docs/threat-model.md:20-67` — trust boundaries and protected assets.

The page must distinguish development conveniences from production requirements:

- durable atomic state;
- signer custody;
- qualified closed profile;
- provider credential acquisition after authorization and reservation;
- reconciliation;
- receipt storage and disclosure controls;
- observability without secret leakage;
- supported runtime and release pinning.

Do not claim a production-ready hosted service unless there is a release-qualified deployable service and an exact deployment procedure.

### 12. Adapter authoring and qualification

Sources:

- `auths-proof/bindings/typescript/docs/adapter-authoring.md:1-29`.
- `auths-proof/bindings/python/docs/INTEGRATION_RECIPES.md:3-44`.
- `auths-proof/core/crates/auths-ports/src/lib.rs:194-456` — principal, signature, matcher, profile, budget, status, and assurance ports.
- `auths-proof/bindings/public-topology-v1.json:30-31` — public framework contracts and qualified profiles.

Document supported extension contracts separately from internal implementation mechanisms. Include the relevant `testkit` conformance functions from `auths-proof/bindings/typescript/api/public-api.txt:143-176` and `auths-proof/bindings/python/api/public-api.txt:115-135`.

### 13. Authority model

This must be a substantive conceptual chapter, not four paragraphs.

Sources:

- Trust anchors: `auths-proof/core/spec/v1/protocol.md:48-63`.
- Grants: `auths-proof/core/spec/v1/protocol.md:65-85`.
- Action constraints: `auths-proof/core/spec/v1/protocol.md:87-106`.
- Plans: `auths-proof/core/spec/v1/protocol.md:108-131`.
- Action envelopes: `auths-proof/core/spec/v1/protocol.md:133-151`.
- Trust-anchor type: `auths-proof/core/crates/auths-model/src/lib.rs:3202-3319`.
- Authoring: `auths-proof/core/crates/auths-author/src/lib.rs:35-129`, `auths-proof/core/crates/auths-author/src/lib.rs:350-625`, and `auths-proof/core/crates/auths-author/src/lib.rs:898-1039`.

Use worked examples showing a parent authority, a valid narrower child, and rejected widening along each important dimension.

### 14. Verification model

Sources:

- Inputs: `auths-proof/core/spec/v1/verification-algorithm.md:3-22`.
- Decode: `auths-proof/core/spec/v1/verification-algorithm.md:26-33`.
- Resolution: `auths-proof/core/spec/v1/verification-algorithm.md:35-42`.
- Principal control: `auths-proof/core/spec/v1/verification-algorithm.md:44-66`.
- Authority branches: `auths-proof/core/spec/v1/verification-algorithm.md:68-89`.
- Plan evaluation: `auths-proof/core/spec/v1/verification-algorithm.md:91-106`.
- Action binding: `auths-proof/core/spec/v1/verification-algorithm.md:108-134`.
- Determinism: `auths-proof/core/spec/v1/verification-algorithm.md:152-164`.
- Staged Rust types: `auths-proof/core/crates/auths-verifier/src/lib.rs:100-296`.
- Stage entry points: `auths-proof/core/crates/auths-verifier/src/lib.rs:1230-1652`.

Include a single clear diagram of the stages and link each stage to stable failure codes.

### 15. Decisions, errors, and safe responses

Sources:

- `auths-proof/core/spec/v1/error-codes.md:6-96`.
- `auths-proof/core/crates/auths-model/src/lib.rs:4122-4579` — stage, decision, code, portable result, denial, and requirement types.
- `auths-proof/bindings/typescript/src/product.ts:44-124` — product result variants.

Generate the stable-code table from the authoritative core list or validate a curated table against it. Never invent underscore-separated aliases such as `action_mismatch`; the current code uses values such as `action-body-mismatch` at `auths-proof/core/spec/v1/error-codes.md:35`.

### 16. Evidence, status, assurance, and registries

Sources:

- Evidence and status: `auths-proof/core/spec/v1/protocol.md:153-171`.
- Registry overview: `auths-proof/core/spec/v1/registry.md:13-123`.
- Registries and executable configuration: `auths-proof/core/crates/auths-registries/src/lib.rs:24-953`.
- Assurance evaluation: `auths-proof/core/crates/auths-assurance/src/lib.rs:21-127`.
- Port contracts: `auths-proof/core/crates/auths-ports/src/lib.rs:194-456`.

Explain that adapters establish bounded facts and cannot manufacture authority results.

### 17. Limits, canonical encoding, and identifiers

Sources:

- Protocol limits: `auths-proof/core/spec/v1/protocol.md:234-264`.
- Model defaults and hard caps begin at `auths-proof/core/crates/auths-model/src/lib.rs:18`.
- `VerifierLimits`: `auths-proof/core/crates/auths-model/src/lib.rs:3321-3419`.
- Canonical CBOR schema: `auths-proof/core/spec/v1/auths-proof.cddl`.
- Domain separation and identifiers: `auths-proof/core/spec/v1/domain-separation.md:1-94`.
- Codec facade: `auths-proof/core/crates/auths-codec/src/lib.rs:1-34`.

Explain why bounded decoding, deterministic encoding, domain separation, and work reservation are security properties rather than serialization trivia.

### 18. Principal adapters

Create one overview page and focused reference subsections. Do not create a marketing landing page for each adapter.

Sources:

- `did:key`: `auths-proof/core/spec/v1/did-key.md:3-40`.
- `did:web`: `auths-proof/core/spec/v1/did-web.md:3-152`.
- `did:keri`: `auths-proof/core/spec/v1/did-keri.md:3-117`.
- SPIFFE/X.509: `auths-proof/core/spec/v1/spiffe-x509.md:3-41`.
- WebAuthn: `auths-proof/core/spec/v1/webauthn.md:3-55`.
- HSM attestation: `auths-proof/core/spec/v1/hsm-attested.md:3-24`.
- Registry identifiers: `auths-proof/core/spec/v1/registry.md:29-46`.

For each adapter document:

- what fact it establishes;
- what evidence is required;
- what remains verifier-local;
- what live acquisition is outside core;
- assurance/freshness behavior;
- unsupported behavior that fails closed.

### 19. Conformance and independent implementation

Sources:

- Conformance artifacts: `auths-proof/core/spec/v1/protocol.md:266-283`.
- Canonical fixture manifest: `auths-proof/core/fixtures/v1/manifest.json`.
- Mutation corpus: `auths-proof/core/conformance/v1/mutations.json`.
- Formal vectors: `auths-proof/core/formal-vectors/v1/manifest.json`.
- Independent implementations: `auths-proof/bindings/independent/README.md:1-42`; correct its stale `implementations/go` path before copying commands.
- Cross-language journey inventory: `auths-proof/bindings/customer-journey-matrix-v1.json:94-318`.

Describe which claims are byte equivalence, semantic equivalence, conformance, fuzz/property evidence, or formal refinement. Never call these an independent security audit.

## Examples section

Do not duplicate every demo README. Curate demos by the question they answer and link to the source. Every demo card must carry a maturity label:

- minimal example;
- interactive demo;
- production-shaped reference;
- benchmark/testkit;
- demo-only capability.

### Minimal and offline

- Offline verification: `auths-proof/demos/offline-verification/README.md:1-14`.
- MCP demo: `auths-proof/demos/mcp/auths-mcp-demo/`.
- Live lab and service: `auths-proof/demos/live-lab/` and `auths-proof/demos/live-service/`.

### Agents and collaboration

- Cross-company incident response:
  - run and happy path: `auths-proof/demos/cross-company-incident-response/README.md:7-103`;
  - attack lab: `auths-proof/demos/cross-company-incident-response/README.md:104-125`;
  - trust and disclosure: `auths-proof/demos/cross-company-incident-response/README.md:127-164`;
  - architecture: `auths-proof/demos/cross-company-incident-response/docs/architecture.md:1-84`;
  - threat model: `auths-proof/demos/cross-company-incident-response/docs/threat-model.md:1` onward.
- GitHub issue workflow:
  - product question and proof: `auths-proof/demos/github-issue/docs/about.md:3-60`;
  - architecture and source map: `auths-proof/demos/github-issue/docs/architecture.md:63-115`;
  - execution, claims, recovery, receipts, HTTP, and deployment: `auths-proof/demos/github-issue/docs/architecture.md:117-247`.
- Radicle issue workflow: `auths-proof/demos/radicle-issue/`.

### Infrastructure and data

- Kubernetes rollout: `auths-proof/demos/kubernetes-rollout/docs/architecture.md:16-107`.
- OpenTofu plan: `auths-proof/demos/opentofu-plan/docs/architecture.md:14-96`.
- PostgreSQL data change: `auths-proof/demos/postgresql-data-change/docs/architecture.md:14-94`.
- REST records authorization: `auths-proof/demos/rest-api-authorization/docs/architecture.md:1` onward.

### Payments

- Use `auths-proof/demos/STRIPE_DEMO_DESIGN_LANGUAGE.md:7-40` for the common presentation and truthfulness rules.
- Curate the Stripe demos by operation and security question; do not expose `stripe-payment-common` as a user-facing example.
- Clearly distinguish Stripe test-mode demos from supported SDK profiles.

### Identity and transport

- Identity over Iroh: `auths-proof/demos/identity-iroh/docs/about.md` and `docs/architecture.md`.
- Make explicit that transport delivery and authenticated channels do not grant authority.

### Required demo page template

Every demo detail page must answer:

1. What problem does this demonstrate?
2. What does it prove?
3. What does it not prove?
4. Where are the trust and credential boundaries?
5. What exact action is authorized?
6. When can the provider credential be acquired?
7. What happens on replay or ambiguous outcome?
8. What receipts or evidence are produced?
9. How is it run and tested?
10. What must change for production?

## API and reference generation

### TypeScript

Authoritative inputs:

- Package exports: `auths-proof/bindings/typescript/package.json:9-38`.
- Installed public surface: `auths-proof/bindings/typescript/api/public-api.txt:3-176`.
- Runtime support: `auths-proof/bindings/typescript/sdk-runtime-contract.json`.
- Public declarations: build the package and consume `dist/*.d.ts` or the packed artifact.

Requirements:

- Generate or validate every documented symbol against the packed package.
- Preserve entry-point grouping: root, identity, verify, profiles, integrations, framework, testkit.
- Do not expose internal modules merely because source files exist.
- Examples must import only exported package paths.

### Python

Authoritative inputs:

- Public modules and symbols: `auths-proof/bindings/python/api/public-api.txt:1-135`.
- Runtime support: `auths-proof/bindings/python/sdk-runtime-contract.json`.
- Installed wheel, explicit `__all__`, and type information.

Requirements:

- Generate or validate reference against an installed wheel.
- Document context-manager ownership and `aclose()` behavior.
- Keep `auths.verify`, `auths.profiles`, `auths.integrations`, `auths.framework`, and `auths.testkit` separate.

### Rust

Authoritative inputs:

- Consumer facade: `auths-proof/core/crates/auths/src/lib.rs:1-30`.
- Protocol facade: `auths-proof/core/crates/auths-proof/src/lib.rs:1-181`.
- Crate inventory: `auths-proof/README.md:43-104`.

Requirements:

- Lead with `auths`/`auths-proof` facades.
- Provide a crate map by responsibility.
- Link to generated rustdoc for exhaustive item documentation.
- Do not flatten low-level crates into the quickstart.

### Validation rule

No page may use the labels `generated`, `qualified`, `executable`, `verified`, `supported`, or `exact project` unless the build proves that specific claim.

## Executable example pipeline

Use the real recipe system:

- Manifest: `auths-proof/bindings/recipes/manifest.json:11-16`.
- Runner: `auths-proof/bindings/recipes/tools/run.mjs:15-36`.
- Documentation extraction example: `auths-proof/bindings/recipes/tools/generate-docs.mjs:16-29`.

Implement a docs sync/check process that:

1. selects a pinned `auths-proof` commit or release artifact;
2. reads the maintained recipe sources;
3. builds the packed TypeScript package and Python wheel as the product CI expects;
4. runs the recipes rather than checking only that strings are non-empty;
5. captures normalized expected output;
6. renders code without editing it in `auths-docs`;
7. fails if the source or output changes without a docs refresh;
8. never stores credentials or private material; and
9. labels examples as repository-local until publication is genuinely available.

If the full artifact build is temporarily unavailable, show a conspicuous `repository preview` label and do not use qualification language.

## Content writing standards

- Write for a developer trying to make a system work, not for an internal architecture review.
- Lead with the outcome, then explain the mechanism.
- Use `Auths`, `authority`, `proof`, `action`, `profile`, `provider`, `receipt`, and result terms consistently.
- Define a term at first use.
- Prefer concrete examples over adjective-heavy claims.
- Separate protocol decisions from runtime failures.
- Always state whether a code path can reach a provider.
- Always state whether retry is safe.
- Always distinguish development from production.
- Always distinguish a supported public profile from a demo integration.
- Never use a digest, identity, status badge, or output value invented solely for presentation.
- Do not expose internal content provenance, schema names, page IDs, or build mechanics to ordinary readers.
- Avoid pages that only restate a title in 100-200 words.
- A conceptual page should contain a model, at least one worked example, important failure cases, and links to exact reference material.
- An operational page should contain commands or procedures, preconditions, expected observations, stop conditions, and recovery.

## Availability and maturity labels

Use a small consistent vocabulary:

- `Prelaunch`
- `Pre-audit`
- `Repository preview`
- `Public SDK surface`
- `Qualified profile`
- `Demo integration`
- `Production-shaped reference`

Do not use `stable` for current prelaunch pages or APIs unless product policy explicitly changes.

## Implementation phases

### Phase 1: remove constraints and establish the new shell

- Remove the schema/content graph/fixture machinery listed above.
- Reduce navigation to Start, Guides, Examples, and Reference.
- Establish ordinary MDX authoring.
- Fix desktop navigation collisions and responsive layout.
- Add prominent prelaunch/pre-audit status.

### Phase 2: ship the three real starting paths

- TypeScript exact-action quickstart.
- Python exact-action quickstart.
- Rust offline-verification quickstart.
- Run and validate all code from product-owned sources.

Do not proceed to broad page generation until these three paths are excellent.

### Phase 3: write core guides and concepts

- Identity.
- Verification.
- Delegation.
- Plans and approvals.
- Recovery.
- Receipts.
- Production integration.
- Authority and verification conceptual chapters.

### Phase 4: build real reference

- TypeScript installed-artifact reference.
- Python installed-wheel reference.
- Rust facade/crate map.
- Protocol, stable-code, registry, limits, adapter, and conformance reference.

### Phase 5: curate examples

- Add the categorized demo gallery.
- Write only the minimum context needed to route readers into the rich demo source documentation.
- Add production and support-status labels.

### Phase 6: quality pass

- Accessibility.
- Mobile and 1280px desktop layouts.
- Search quality.
- Broken links.
- Page-to-page flow.
- Copy/paste accuracy.
- Status and security-claim audit.

## Testing and acceptance criteria

### Content integrity

- Every code block marked runnable compiles or executes in CI.
- Every expected output is captured from an actual run.
- Every public TypeScript import resolves from the packed package.
- Every public Python import resolves from the installed wheel.
- Every Rust example compiles from a clean consumer crate.
- Every stable error code matches `auths-proof/core/spec/v1/error-codes.md`.
- No output contains fabricated receipt IDs, timestamps, commitments, or verdicts.
- No page describes a blocked or demo capability as publicly released.

### Navigation and reader journeys

- A new reader reaches a working TypeScript or Python example in no more than two navigation choices from the homepage.
- A verifier implementer reaches the protocol algorithm in no more than two choices.
- An operator can find recovery and reconciliation without entering the protocol reference.
- An agent developer is routed to delegation and MCP guides without requiring a separate top-level Agents universe.
- No orphan pages, empty category pages, duplicate journeys, or placeholder reference pages remain.

### Design

- Header navigation does not overlap at 1280px.
- Main content remains readable at 320px, 768px, 1280px, and 1440px.
- Code scrolls horizontally without causing page overflow.
- Language tabs are keyboard accessible and synchronized where appropriate.
- Focus states are visible.
- Status is not communicated by color alone.
- Headings do not consume most of the first viewport on ordinary guide pages.

### Reference

- TypeScript reference covers all intended public symbols from `api/public-api.txt`, grouped by package entry point.
- Python reference covers all intended public symbols from its `api/public-api.txt`, grouped by module.
- Each high-level result union documents all terminal variants.
- Protocol reference links stable codes to stages and safe responses.
- Adapter reference explains supported and unsupported behavior.

### Honest qualification

- Delete the zero-commit fixture bundle.
- Documentation builds must identify the exact product source or artifact they use.
- Qualification scripts must run artifacts, not inspect for non-empty strings.
- The UI must not display “qualified” unless the corresponding run is part of the build evidence.

## Required final verification

Before handoff, the implementation agent must:

1. run the docs typecheck, lint, build, and site tests;
2. run the executable example checks against the pinned product artifacts;
3. inspect the homepage, one quickstart, one concept page, one demo page, and each language reference visually;
4. test desktop, tablet, and mobile layouts;
5. compare all installation and import instructions with the package manifests;
6. compare all stable codes with the core error taxonomy;
7. confirm the prelaunch/pre-audit/publication status is visible;
8. search for prohibited misleading phrases and validate every remaining use;
9. report removed architecture, retained components, new content, test results, and any genuinely deferred work.

## Out of scope

- Changing Auths protocol or SDK semantics.
- Adding compatibility routes for the old documentation tree.
- Inventing new product profiles.
- Claiming an external audit.
- Building a runtime CMS.
- Preserving old semantic page identities.
- Maximizing page count.

## Final product standard

The rebuilt docs should feel smaller, denser, more concrete, and more trustworthy than the current site. A reader should encounter real code before publishing machinery, a clear mental model before protocol detail, and exact reference material when they ask for depth.

The documentation is complete when it helps developers use Auths correctly at both the product and protocol levels—not when every possible topic has a schema entry.
