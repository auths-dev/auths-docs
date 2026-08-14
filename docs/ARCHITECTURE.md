# Documentation Architecture

## Purpose

Auths documentation combines two kinds of work that change for different
reasons:

- **platform documentation** reports what a specific Auths release actually
  exposes and proves; and
- **editorial documentation** teaches a person why, when, and how to use those
  capabilities.

They appear together on the public site, but they do not share ownership. A
released API must not depend on a writer remembering to update a copied
signature. A useful guide must not be generated from docstrings and mistaken
for good teaching.

This document defines the boundary between those systems and how they compose
into one documentation product.

## The two lanes

### Platform documentation: automated product truth

Platform documentation is produced from installed, qualified Auths artifacts.
It answers questions whose correct response is determined by a release:

- Which Rust, TypeScript, and Python operations exist?
- What arguments, return types, errors, and version constraints do they have?
- Which Runtime API routes, request fields, outcomes, profiles, and limits are
  supported?
- Which examples execute successfully against the installed SDKs?
- Which assurance claims have current evidence and stated limitations?
- Which semantic identities correspond across languages?

Its source of truth belongs in `auths-proof`: public source documentation,
runtime schemas, release metadata, conformance fixtures, executable scenarios,
and assurance evidence. `auths-docs` consumes a checksum-addressed release
bundle; it does not inspect a mutable sibling checkout during a qualified
build.

Platform documentation is generated because software facts are safest when
the software supplies them. Generated does not mean unreviewed. Changes are
reviewed in the product repository, qualified against installed artifacts, and
then projected into reference pages and fact-backed components.

### Editorial documentation: human-authored understanding

Editorial documentation is written and reviewed by people. It answers
questions that require judgment:

- What should a new user do first?
- Which integration path fits a REST API, an agent, or a production runtime?
- Why are identity, authority, transport, and execution separate?
- Which security boundary matters at this point in a workflow?
- How should an operator respond to a provider-unknown outcome?
- What is the simplest honest explanation of a sophisticated capability?

Its source of truth belongs in `auths-docs`: explanations, page introductions,
journey design, conceptual diagrams, recommendations, landing-page curation,
and related-topic choices.

Editorial content may refer to product facts and tested scenarios by stable
identity. It must not copy mutable signatures, endpoint inventories, version
tables, expected outputs, or assurance status into prose.

## Three block-level provenance classes

Every public semantic block has exactly one provenance class:

| Provenance | Owner | Typical content | How it enters a page |
| --- | --- | --- | --- |
| Generated fact | `auths-proof` release bundle | API signatures, fields, routes, errors, limits, profiles, versions, assurance status | A typed fact reference |
| Tested scenario | Qualified scenario artifact | Commands, Rust/TypeScript/Python code, normalized results, adversarial outcomes | A scenario and optional step reference |
| Editorial narrative | `auths-docs` | Explanations, recommendations, conceptual diagrams, transitions, page ordering | Authored content |

The distinction is made at block level rather than page level. A guide can
open with editorial explanation, render a tested three-language example, show
a generated outcome table, and finish with editorial next steps. Each block
still has one owner.

## Composition model

```mermaid
flowchart LR
  subgraph Product["auths-proof · release truth"]
    F["Generated facts"]
    S["Qualified scenarios"]
    E["Assurance evidence"]
  end

  subgraph Docs["auths-docs · editorial intent"]
    N["Narrative"]
    J["Journeys and hierarchy"]
    C["Curation"]
  end

  F --> B["Immutable docs bundle"]
  S --> B
  E --> B
  B --> P["Strict page compiler"]
  N --> P
  J --> P
  C --> P
  P --> G["Verified page graph"]
  G --> H["HTML"]
  G --> M["Canonical Markdown"]
  G --> X["Search and navigation"]
  G --> A["Agent-readable surfaces"]
```

The verified page graph is the sole publishable content model. HTML,
Markdown, navigation, search, sitemaps, and LLM-facing outputs are projections
of that graph. They must not maintain independent page inventories.

## Stable joins, not copied text

Authored pages declare the product identities they use. For example, a guide
may depend on an operation, a scenario, a profile, and an assurance claim:

```yaml
id: auths.page.get-started.quickstarts.local-rest-effect/1
uses:
  operations:
    - auths.operation.authority.execute/1
  scenarios:
    - auths.scenario.local-rest-effect/1
  profiles:
    - auths.profile.application.rest-effect/1
  claims:
    - auths.claim.exact-effect-commitment/1
```

The page selects those identities through registered components. The compiler
resolves them against one release bundle and rejects unknown, missing, or
incompatible identities. This makes an API change visible as a dependency
change instead of allowing stale copied prose to survive.

Semantic identities are versioned when meaning changes. Pages do not reconnect
to a new operation merely because its function name looks similar.

## Information architecture ownership

The top-level product sections are an editorial product decision:

- Get started
- Identity & trust
- Authority
- Agents
- Production operations
- Developers

Reference and Assurance are cross-cutting lookup surfaces. They do not compete
with the six primary journeys.

The hierarchy must be stored as a strict, typed registry rather than maintained
independently in prose, route folders, landing cards, and sidebars. Each page
declares a stable page identity, canonical path, owning section, parent,
navigation group, order, and page type.

From that registry, the site derives:

- top and left navigation;
- breadcrumbs and previous/next links;
- landing-page descendants;
- canonical routes and sitemap entries;
- search and agent indexes;
- orphan and cycle reports; and
- a readable hierarchy snapshot for planning and review.

The six top-level sections should change rarely. Leaf pages and groupings can
evolve as the product and its audience become better understood. The registry,
not a planning Markdown file, is the live source of truth.

## What each repository owns

| Concern | `auths-proof` | `auths-docs` |
| --- | --- | --- |
| Public SDK and Runtime API behavior | Defines and qualifies | Renders from bundle |
| Public source documentation | Owns | Displays through generated reference |
| Semantic identities and cross-language parity | Defines | Resolves |
| Executable example source and expected outcome | Qualifies | Selects and contextualizes |
| Assurance evidence and limitations | Produces | Presents |
| Editorial prose and conceptual diagrams | Does not own | Authors and reviews |
| Journey hierarchy and page ordering | Supplies typed constraints | Owns product choice |
| Page compiler and visual components | Does not own | Implements |
| HTML, Markdown, search, and navigation projections | Supplies inputs | Generates from one graph |
| Release qualification | Produces immutable bundle | Verifies bundle and site candidate |

## Rules that prevent the lanes from colliding

1. If released software can make a statement false, represent it as a
   generated fact or tested scenario.
2. Editorial prose explains facts; it does not duplicate them.
3. Public executable code comes from a qualified scenario, not a raw authored
   code fence.
4. Generated reference pages and generated Markdown are never edited by hand.
5. Navigation, search, sitemap, Markdown, and HTML share one page registry and
   page graph.
6. `auths-docs` never imports mutable files from a neighboring `auths-proof`
   checkout for a release build.
7. A page may have only one canonical identity, route, owner, and parent.
8. Cross-topic links are explicitly labelled **Related topics** and never hide
   a missing page in the current journey.
9. Assurance claims always display their evidence scope and limitation.
10. Credentials, private keys, raw protected payloads, sealed commands, and
    unrestricted receipt detail never enter documentation artifacts.

## Build-time failure boundaries

The documentation build must fail when:

- a page references an identity absent from its selected release bundle;
- a page uses a fact or scenario it did not declare;
- two pages claim the same identity or canonical path;
- navigation has a missing parent, cycle, duplicate order, or orphan;
- a generated fact is manually recreated in an editorial slot;
- an executable example is not backed by a qualified scenario;
- HTML and Markdown contain different semantic blocks;
- an assurance claim has no current evidence or no limitation;
- an internal link promises a reader job the destination does not fulfill; or
- the bundle digest used to build the site differs from the qualified digest.

## Deliberate exclusions

This architecture does not use a runtime CMS, production database, or live API
introspection. Published documentation is static-first and release-pinned.
Client-side code is limited to interaction such as navigation state, search,
language synchronization, and copy actions.

Auths is prelaunch. When information architecture or product naming is wrong,
the preferred response is a clean correction rather than compatibility routes,
deprecated documentation trees, or migration shims. Git history preserves the
old design.

