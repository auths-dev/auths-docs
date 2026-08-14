# Prototype Tooling

## Purpose

This is a bounded design prototype, not AP-SPEC-040 implementation. The tools
must make it fast to evaluate the visual system, landing-page hierarchy, MDX
authoring, and multi-language code experience without pre-building the future
release-contract and generated-reference machinery.

## Current stack

| Concern | Choice | Reason |
| --- | --- | --- |
| Runtime | Node.js 22 | Matches the maintained modern JavaScript baseline |
| Package manager | npm with committed lockfile | Already supported by the prototype initializer |
| Application shell | Vinext on Vite | Fast local preview and static/worker-compatible build |
| UI | React server components plus small client islands | The language switch needs limited state; documentation remains server rendered |
| Authoring | MDX 3 | Lets prose remain readable while embedding a small allowlisted component vocabulary |
| Styling | CSS custom properties and ordinary CSS | Makes the design system explicit and portable without a component-library dependency |
| Type safety | Strict TypeScript | Keeps page and component contracts visible |
| Checks | ESLint, TypeScript build, rendered HTML tests | Enough for template iteration without pretending the full qualification gate exists |

All dependency versions are exact in `package.json` and `package-lock.json`.

## Content shape

The sample technical page is authored in `.mdx` and rendered by a route wrapper.
It may use only these prototype components:

- `GuideStep`
- `GuideCallout`
- `CodeGroup`
- `ProofSummary`

`CodeGroup` synchronizes one language choice across the page and persists the
preference on the device. Its snippets are illustrative prototype content;
they are not yet extracted from executable examples.

## Explicit exclusions

This prototype does not include:

- automatic SDK or endpoint extraction;
- stable operation/page identities;
- generated reference pages;
- executable example qualification;
- canonical Markdown twins;
- Pagefind or another search index;
- release/version selection;
- documentation-contract ingestion;
- cross-repository CI; or
- the final deployment and accessibility matrix.

Those belong to the AP-SPEC-040 epics and must not be smuggled into template
iteration.

## Framework checkpoint

AP-SPEC-040 currently selects Astro and Starlight for the complete product.
This prototype uses Vinext because it offers the immediate preview environment
used to iterate on design. Before Epic 5 begins, make one explicit decision:

1. port the approved design/content components into Astro/Starlight; or
2. amend AP-SPEC-040 with measured evidence that this shell better satisfies
   static output, MDX constraints, machine rendering, accessibility, and
   maintenance requirements.

Do not let the existence of prototype code make that architectural decision by
inertia.
