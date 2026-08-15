# Documentation Maintenance

## Goal

Maintain documentation that stays correct as Auths changes, remains coherent
as the site grows, and teaches real reader jobs without synchronizing the same
fact across multiple files.

The core rule is:

> Change each fact at its owner, then rebuild every projection.

Product facts change in `auths-proof`. Editorial explanations and the route
hierarchy change in `auths-docs`. HTML, Markdown, search, navigation, sitemaps,
and LLM-facing indexes are outputs.

Read [ARCHITECTURE.md](./ARCHITECTURE.md) before changing an ownership
boundary.

## Know what may be edited

| Material | Edit in `auths-docs`? | Source of truth |
| --- | ---: | --- |
| Public TypeScript or Python symbol | No | Installed/public API contract in `auths-proof` |
| Runtime route, field, outcome, profile, or limit | No | Runtime/release contract in `auths-proof` |
| Stable error or protocol registry entry | No | Product registry in `auths-proof` |
| Maintained recipe source or expected outcome | No | Recipe manifest and source in `auths-proof` |
| Conformance or assurance evidence | No | Product evidence in `auths-proof` |
| Explanation, recommendation, diagram, caveat | Yes | `content-v2/**/*.mdx`; homepage copy in `content-v2/home.json` |
| Public route, section, group, and ordering | Yes, once | `content-v2/navigation.json` |
| Product snapshot files | Only through the sync tool | Pinned `auths-proof` artifacts |
| Files generated under `public/` | No | `tools/content/build.mjs` |

Use a simple ownership test: **could a software release make this statement
false?** If yes, it belongs in the product lane. If it explains a concept,
recommends a path, or orders a reader journey, it belongs in the editorial
lane.

## Editorial authoring

### Improve an existing page

Edit its MDX source under `content-v2/`. Authors are free to choose the page
structure that best teaches the subject. Do not introduce a schema merely to
force a standard sequence of hero, cards, steps, and next actions.

Keep frontmatter minimal and valid:

```yaml
---
title: Verify authority
description: Decide whether a proof authorizes an exact application action.
status: prelaunch
---
```

When a page needs product truth, use a registered MDX component. Do not paste
an API inventory, stable-code table, maintained recipe, or claimed result into
prose.

After editing, regenerate the machine-readable projections and review both the
rendered page and its route-level Markdown twin.

### Add a page

1. Name the reader, their starting state, and the outcome the page delivers.
2. Add one MDX file under `content-v2/` with minimal frontmatter.
3. Register that source exactly once in `content-v2/navigation.json`.
4. Place it in the section and group that match the reader journey.
5. Add real commands, product-owned recipes, procedures, or worked examples
   where the subject requires them.
6. Give the reader an honest failure boundary and a useful next action.
7. Run `npm run docs:build`; unregistered and multiply registered sources must
   fail immediately.

Do not infer the public URL from the file location. The registry is the route
contract.

### Move, merge, or remove a page

Auths is prelaunch, so correct the hierarchy cleanly:

1. Change `content-v2/navigation.json` and the MDX sources in the same change.
2. Update inbound editorial links to the chosen canonical route.
3. Regenerate Markdown, search, sitemap, discovery, and LLM surfaces.
4. Confirm that the old route is absent from both source and outputs.
5. Run the audit to find orphans, broken links, and navigation regressions.

Do not add compatibility aliases, duplicated pages, deprecated route trees, or
redirect machinery unless post-launch policy explicitly requires them.

### Change the top-level hierarchy

The current four destinations—Start, Guides, Examples, and Reference—are an
editorial product choice, not a protocol contract. Conceptual material lives
inside Guides. Change the hierarchy when reader research or product
positioning justifies it.

Make the change once in `content-v2/navigation.json`. The left navigation,
breadcrumbs, previous/next links, route list, search metadata, sitemap, and
Markdown inventory must all follow from that registry. Do not maintain a
second route list in a planning document or page component.

## Product truth maintenance

### Change an SDK function, argument, or module

1. Change and document the public surface in `auths-proof`.
2. Update the installed/public API contract and parity evidence there.
3. Run the relevant product qualification.
4. Produce a new documentation bundle from the selected product revision.
5. Synchronize a fresh `product-snapshot/` into `auths-docs`.
6. Run `npm run docs:build` to verify manifests, digests, and component joins.
7. Review generated reference and every editorial page that uses the affected
   product component.
8. Edit prose only when its explanation or recommendation changed.

The product snapshot can temporarily record separate `sourceCommit` and
`docsContractSourceCommit` values. This is permitted only when the branches are
explicitly different and both revisions are preserved. Never describe that
state as one qualified release. Before publication, prefer a snapshot in which
the documentation contract and selected product truth converge on the same
release revision.

### Refresh the checked-in product snapshot

Generate an Auths documentation bundle from `auths-proof`, then run the
explicit sync command from `auths-docs`:

```bash
node tools/content/sync-product-snapshot.mjs \
  --bundle /absolute/path/to/docs-bundle \
  --product /absolute/path/to/auths-proof
```

The sync verifies bundle digests, copies the selected product contracts,
recipes, protocol files, and evidence, records their revisions and digests,
and replaces `product-snapshot/` as one unit.

Review snapshot changes as product changes. A large unexplained diff, an
unexpected revision, or a digest mismatch is a stop condition.

### Add or change a recipe

1. Maintain the recipe source and outcome contract in `auths-proof`.
2. Execute and qualify it against the supported installed SDKs there.
3. Refresh `product-snapshot/`.
4. Update that recipe's exact source ranges and explanations in
   `content-v2/code-walkthroughs.json`.
5. Reference the recipe by ID from editorial MDX with `Recipe`.
6. Let the component render the pinned source, short walkthrough steps, and
   qualification state.

Every non-empty recipe line must belong to exactly one walkthrough step, and a
tutorial step may contain at most 20 source lines. The build verifies both
rules against the pinned source. Do not copy a shorter version into MDX.

Never convert a manifest’s `expected` string into fabricated console output.
Expected behavior and observed execution evidence are different artifacts.

The current Python recipe `03-execute-exact-action` is the model for handling a
bad join honestly. The pinned source imports `verify_receipt` from `auths`, but
the pinned public API exposes it from `auths.verify`. The build labels that
projection **Qualification blocked**. Fix the import and re-execute the recipe
in `auths-proof`, refresh the snapshot, and confirm the warning disappears.
Do not patch the copied recipe in `auths-docs`.

### Add a Runtime API fact, stable code, profile, or assurance claim

Define and version the fact in `auths-proof`, include it in the product bundle
or selected product contracts, refresh the snapshot, and render it with a
fact-backed component. An editor separately decides whether the new fact needs
a guide, explanation, landing-page link, or release note.

Reference completeness and editorial prominence are separate decisions.

## Maintaining truth components

Truth components are deliberately narrow joins between MDX and the pinned
snapshot. When adding or changing one:

1. identify the exact product artifact it consumes;
2. validate its schema, revision, and digest before rendering;
3. define how missing, incompatible, or unqualified data appears;
4. implement equivalent HTML and Markdown projections;
5. add a build failure for unknown component inputs; and
6. keep reader-facing explanation in MDX rather than component code.

Keep schemas and contracts that prove real things: manifest shape, artifact
hashes, API inventories, Runtime contracts, stable-code registries, and
conformance evidence. Remove or reject schemas whose purpose is to make every
editorial page look alike.

Ordinary Markdown tables and generated reference tables must use the shared
`DocsTable` presentation. Author-only checklists and provenance belong in MDX
comments, not visible prose. The table, code-example, and editorial-leakage
audits enforce those boundaries across browser and machine-readable outputs.

## Generated outputs

`npm run docs:build` reads `content-v2/navigation.json`, every registered MDX
source, the registry-owned homepage content, and `product-snapshot/`. It
validates one-to-one route coverage, rejects competing static page entrypoints,
and produces:

- one `.md` twin per public route;
- `search-index.json`;
- `sitemap.xml`;
- `llms.txt` and `llms-full.txt`;
- `reference-manifest.json`;
- `.well-known/auths-docs.json`; and
- `robots.txt`.

Never edit those outputs by hand. If an output is wrong, repair its MDX,
navigation entry, product artifact, truth component, or projector, then
regenerate it.

At runtime, `app/lib/docs-content.ts` loads the same MDX source set and route
registry. Shared page-shell components derive the left navigation,
breadcrumbs, active state, and previous/next links. A page component must not
hard-code its own route neighborhood.

## Validation commands

Run the focused checks while editing:

```bash
npm run docs:build
npm run typecheck
npm run lint
npm run lint:bash
```

Build and inspect the static site:

```bash
npm run build
```

Run the systematic page and navigation audit:

```bash
npm run audit:docs
```

Before publishing or calling a documentation revision complete, run the full
qualification:

```bash
npm run qualify
```

`qualify` is the final gate, not a substitute for reading the documentation.
It must be paired with an editorial review of the changed journeys.

## Review checklist

### For every page change

- Does the page answer one distinct reader question?
- Does it contain enough concrete code, procedure, or worked reasoning for
  that question?
- Are product facts rendered from the snapshot rather than copied into prose?
- Are caveats and stop conditions visible before a dangerous action?
- Does the full left navigation remain present?
- Do breadcrumbs and previous/next links match the registry?
- Does the route-level Markdown preserve the same useful meaning?
- Are next actions specific and relevant?

### For structural changes

- Does every MDX source appear exactly once in `navigation.json`?
- Is every registered route unique and inside its section?
- Does every section register its own landing page?
- Are there no orphaned routes or generic cards leading to unrelated pages?
- Do search, sitemap, discovery, and LLM indexes contain the same page set?
- Do desktop, collapsed-navigation, tablet, and mobile layouts remain usable?

### For product-backed changes

- Does the snapshot identify the intended product and documentation-contract
  revisions?
- Do all bundle and recipe digests verify?
- Is observed qualification kept distinct from declared expected behavior?
- Are blocked or prelaunch capabilities labelled honestly?
- Are assurance claims accompanied by evidence scope and limitations?

## Periodic editorial maintenance

Automation can prove consistency, not usefulness. On a regular cadence:

- review search terms that produce no useful result;
- ask an unfamiliar reader to complete the Start journeys;
- inspect whether guides reach working code or an operational procedure early;
- remove pages that repeat another reader job;
- verify that landing cards describe their destination accurately;
- review security language for accidental overclaiming;
- revisit the hierarchy using reader behavior and support questions; and
- check external integration guidance against primary sources.

Page count is not a success metric. A smaller set of truthful, connected pages
is better than a large template-complete site that cannot help someone ship.

## Security and privacy hygiene

Documentation, recipes, fixtures, screenshots, logs, generated Markdown, and
search indexes must not contain:

- private keys or provider credentials;
- live OAuth tokens, cookies, certificates, or signed production requests;
- raw protected business payloads;
- sealed commands or unrestricted receipt details;
- customer identifiers or production topology; or
- full authorized disclosures presented as the default receipt view.

Use deterministic synthetic identities and bounded fixtures. Receipt examples
default to opaque or summary disclosure. A full view requires an explicit
teaching purpose and synthetic data.

## Emergency corrections

For a dangerous instruction, exposed secret, or materially false security
claim:

1. remove or correct the unsafe public content immediately;
2. revoke or rotate any exposed credential outside the documentation workflow;
3. identify whether the defect originated in product truth, recipe source,
   editorial MDX, a truth component, or a projector;
4. repair the owner and regenerate every output;
5. add a regression check at the boundary that failed; and
6. record the affected public interval.

Do not preserve known-dangerous content merely to keep a snapshot and site
revision synchronized.

## Definition of maintained

A documentation change is complete when:

- the fact or narrative changed at its proper owner;
- every MDX source and public route has one registry entry;
- the selected product snapshot and all digests verify;
- generated and editorial content have unambiguous provenance;
- HTML and Markdown communicate the same useful meaning;
- navigation, breadcrumbs, and previous/next links derive from the registry;
- recipes and product claims expose their real qualification state;
- security boundaries and limitations remain explicit;
- the documentation build, audits, and qualification pass; and
- a human review confirms that the affected reader journey is actually useful.
