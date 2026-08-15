# Documentation Architecture

## Purpose

Auths documentation combines two kinds of work that change for different
reasons:

- **platform documentation** reports what a pinned Auths product revision
  actually exposes; and
- **editorial documentation** teaches a reader why, when, and how to use those
  capabilities.

The public site composes both lanes, but it does not blur their ownership. A
released API must not depend on a writer remembering to update a copied
signature. A useful guide must not be generated from a symbol inventory and
mistaken for teaching.

The architecture deliberately keeps the content model small:

- free-form MDX for authored explanations;
- one explicit JSON registry for routes and navigation;
- one immutable, checked-in snapshot for product truth;
- a small set of MDX components for joining those sources; and
- one build that validates and projects the result into every public format.

It does not use a typed editorial page DSL, versioned page identities, or a
schema that forces every guide into the same template.

## The two source lanes

### Platform documentation: immutable product truth

Platform documentation answers questions whose correct answer is determined
by a particular Auths revision:

- Which TypeScript and Python public symbols exist?
- Which Runtime API routes, outcomes, profiles, limits, and support boundaries
  are declared?
- Which stable error codes and protocol registries exist?
- Which maintained recipes belong to the product?
- Which conformance fixtures and formal-vector manifests are available?
- Which assurance statements have evidence, and what are their limits?

Those facts originate in `auths-proof`. The docs repository receives them
through an explicit synchronization step and checks the result into
`product-snapshot/`. A normal documentation build reads only that snapshot; it
does not inspect a mutable sibling checkout.

`product-snapshot/` contains several kinds of evidence:

- the verified documentation bundle and its manifest;
- installed TypeScript and Python API inventories;
- Runtime SDK contracts and the stable error registry;
- product-owned TypeScript and Python recipe source;
- protocol and principal-adapter specifications; and
- conformance and formal-vector manifests.

`product-snapshot/snapshot.json` records the selected product revision, the
documentation-contract revision, the contract digest, recipe digests, and the
protocol inventory. Recipe files and bundle artifacts are verified before the
site projects them.

The snapshot currently records two revisions:

- `sourceCommit` is the Auths product revision from which SDK surfaces,
  recipes, protocol files, and product contracts were selected; and
- `docsContractSourceCommit` is the revision that produced the documentation
  bundle manifest.

This split is temporary transition state while the documentation contract and
the selected product work advance on separate branches. It is recorded
explicitly so the site never pretends that two different revisions are one
qualified release. A release snapshot should ultimately converge on one
coherent product revision.

### Editorial documentation: free-form authored understanding

Editorial documentation answers questions that require judgment:

- What should a new user do first?
- Which workflow fits a REST effect, an agent, or a production runtime?
- Why are identity, authority, transport, approval, and execution separate?
- Where does a retry become unsafe?
- Which failure should stop an operator rather than trigger automation?
- What is the simplest honest explanation of a sophisticated capability?

The editorial source lives under `content-v2/**/*.mdx`. Pages use ordinary MDX
so authors can choose the structure that best teaches the subject. The custom
homepage is the one presentation exception: its structured copy lives in
`content-v2/home.json`, is registered at `/`, and feeds both the custom JSX
layout and its generated machine-readable projections. Page frontmatter is
intentionally minimal:

```yaml
---
title: Execute one exact action
description: Bind authority to the exact effect that may reach a provider.
status: prelaunch
---
```

The frontmatter describes the page; it does not define a page grammar. Prose,
headings, tables, diagrams, callouts, and links remain normal editorial
material.

## One route and navigation registry

`content-v2/navigation.json` is the sole source of truth for public content
routes, top-navigation placement, documentation navigation, and ordering. It
owns the homepage route and assigns each MDX source to exactly one route,
section, and navigation group.

The current primary destinations are:

- Start;
- Guides;
- Examples; and
- Reference.

Conceptual material is grouped inside Guides rather than maintained as a
separate top-level destination.

File placement and frontmatter do not silently create or reorder routes. An
MDX file is public only when the registry claims it, and every registered route
must resolve to one source. Draft hierarchy files may help discussion, but
they are not build inputs.

The registry drives all structural UI:

- top-level documentation sections;
- the complete left navigation for the current section;
- active-page state;
- breadcrumbs;
- previous and next links;
- route generation;
- search metadata;
- Markdown URLs; and
- sitemap and agent-readable inventories.

`app/lib/docs-content.ts` is the runtime projection of this registry. It loads
the MDX modules, rejects duplicate routes or sources, rejects incomplete
frontmatter, rejects unregistered MDX, and provides the route graph consumed
by the documentation shell. The page component does not maintain a second
navigation tree.

## Components are truth joins, not page templates

Editorial pages may include registered MDX components such as `Recipe`,
`GeneratedReference`, `StableCodeTable`, `RuntimeEndpoints`, and
`AssuranceClaims`. These components join editorial explanation to data in the
pinned product snapshot.

For example:

```mdx
<Recipe id="03-execute-exact-action" language="python" />
```

The page chooses the reader context and the recipe identity. The component
selects the exact pinned source, verifies its digest, and presents its declared
outcome without inventing runtime output. An author does not paste a mutable
copy of the recipe into the page.

Maintained source examples are projected as walkthroughs rather than one
monolithic code dump. `content-v2/code-walkthroughs.json` maps exact pinned
source ranges to short titles and explanations. Both the browser component and
Markdown projector consume that same mapping, validate complete non-overlapping
coverage, and reject tutorial steps over 20 lines.

Markdown and generated tables share one accessible presentation component.
Editorial provenance stays in MDX comments; the projector strips it before
producing Markdown, search, or LLM surfaces. Dedicated audits fail on raw table
bypasses, oversized unexplained tutorial code, or authoring instructions that
escape into any public surface.

This is the boundary between useful infrastructure and harmful abstraction:

- keep components and schemas that verify or render real product facts;
- keep manifests, digests, API inventories, stable-code registries, and Runtime
  contracts;
- reject schemas that constrain prose into a universal page shape; and
- reject page builders that manufacture headings, examples, or results merely
  to satisfy a template.

## Honest failure is part of the architecture

The build distinguishes a declared recipe from a recipe that is demonstrably
runnable against the pinned public surface. It must never turn an expected
outcome string into fictional execution evidence.

The current Python `03-execute-exact-action` recipe demonstrates this rule. Its
pinned source imports `verify_receipt` from the package root, while the pinned
installed API inventory exports that operation from `auths.verify`. The
projection retains the product-owned source for review and displays a
**Qualification blocked** notice. It does not silently rewrite the import, hide
the mismatch, or label the example executable.

That failure is useful product feedback. The product recipe must be corrected
and re-executed in `auths-proof`; only then should a refreshed snapshot allow
the docs to present it as runnable.

## Composition and projection pipeline

```mermaid
flowchart LR
  subgraph Product["auths-proof · product ownership"]
    API["SDK and Runtime contracts"]
    REC["Maintained recipes"]
    PROTO["Protocol and evidence"]
  end

  API --> SYNC["Explicit snapshot sync"]
  REC --> SYNC
  PROTO --> SYNC
  SYNC --> SNAP["product-snapshot · immutable checked-in truth"]

  subgraph Editorial["auths-docs · editorial ownership"]
    MDX["Editorial MDX and homepage content"]
    NAV["content-v2/navigation.json"]
  end

  SNAP --> BUILD["tools/content/build.mjs"]
  MDX --> BUILD
  NAV --> BUILD
  BUILD --> MARKDOWN["Route Markdown and LLM text"]
  BUILD --> DISCOVERY["Search, sitemap, manifests, discovery"]

  SNAP --> SITE["MDX truth components"]
  MDX --> GRAPH["app/lib/docs-content.ts"]
  NAV --> GRAPH
  GRAPH --> SITE
  SITE --> HTML["Static-first documentation UI"]
```

`tools/content/build.mjs` validates the source set before generating public
artifacts. It enforces one-to-one coverage between the navigation registry and
MDX files, asserts that the application has only the custom homepage and
canonical catch-all route owners, validates the product snapshot and recipe digests, resolves
fact-backed MDX components, and creates:

- a canonical Markdown twin for every route;
- `search-index.json`;
- `sitemap.xml`;
- `llms.txt` and `llms-full.txt`;
- `reference-manifest.json`;
- `.well-known/auths-docs.json`; and
- `robots.txt`.

These files are outputs. They are never parallel editorial sources.

## Ownership boundary

| Concern | `auths-proof` owns | `auths-docs` owns |
| --- | --- | --- |
| Public SDK behavior and exports | Definition, implementation, installed-artifact inventory | Pinned projection |
| Runtime routes, outcomes, limits, profiles | Definition and release contract | Fact-backed presentation |
| Protocol registries and stable error codes | Meaning and versioning | Rendering and explanation |
| Recipe source and qualification | Maintained source, execution, expected outcome | Selection and teaching context |
| Conformance and assurance evidence | Evidence and limitations | Presentation without overclaiming |
| Editorial prose and conceptual diagrams | — | Authorship and review |
| Route hierarchy and page ordering | — | `content-v2/navigation.json` |
| Left navigation, breadcrumbs, next/previous | — | Derived from the route registry |
| HTML, Markdown, search, sitemap, LLM surfaces | Supplies immutable inputs | Generates projections |

If a software release can make a statement false, its source belongs in
`auths-proof`. If the statement explains, recommends, compares, or orders a
reader journey, its source belongs in `auths-docs`.

## Build-time failure boundaries

The documentation build must fail when:

- an MDX source is absent from `navigation.json`;
- a route or MDX source appears more than once;
- a registered source does not exist;
- a section lacks its landing route;
- a route escapes its owning section;
- required frontmatter is missing or unsupported;
- a product manifest, artifact digest, or recipe digest does not match;
- an MDX truth component refers to an unknown product artifact;
- a generated Markdown projection cannot preserve the page’s meaning; or
- generated search, sitemap, discovery, and Markdown outputs cannot be created
  from the same validated source set.

Qualification and content audits add broader reader-facing checks: broken
links, orphan routes, missing navigation, weak or empty pages, bash formatting,
and misleading product claims.

## Deliberate exclusions

The site does not use a runtime CMS, production database, or live API
introspection. Published documentation is static-first and release-pinned.
Client-side code is limited to useful interactions such as navigation state,
search, synchronized language selection, and copy actions.

Auths is prelaunch. When the hierarchy, terminology, or product surface is
wrong, the preferred response is a clean correction—not compatibility routes,
deprecated documentation trees, or migration shims. Git history preserves the
discarded design.
