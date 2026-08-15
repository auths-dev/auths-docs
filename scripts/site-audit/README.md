# Documentation quality audit

Run the complete audit from the repository root:

```bash
npm run audit:docs
```

The command builds the production site, renders every route from the verified
content graph, prints every offending page, and writes the complete structured
report to `outputs/docs-quality-audit.json`.

## Severity

- `error` means a deterministic contract is broken: a page cannot render, a
  route or fragment is missing, navigation disappears, an accessibility name is
  absent, or a generated machine surface is incomplete. Errors fail the command.
- `warning` means editorial review is required: prose may be thin, examples may
  be sparse, metadata may be generic, or pages may be overly repetitive.
  Warnings do not fail the command because some concise and code-free pages are
  intentional.
- `info` identifies a notable condition that is not inherently wrong, such as a
  concept or landing page containing no code.

## Checks

| Audit | What it checks |
| --- | --- |
| `navigation.mjs` | Route status and content type, topic/reference sidebars, active state, breadcrumbs, previous/next links, incoming links, mobile restore control, and sticky/scrollable sidebar CSS. |
| `content-depth.mjs` | Page-type word and section thresholds, heading structure, useful descriptions, fragmented prose, and unfinished placeholder copy. Code is excluded from prose counts. |
| `code-examples.mjs` | Required code on practical pages, empty examples, tested-scenario identity, quickstart language parity, and low example density. |
| `accessibility.mjs` | Document language and viewport, landmarks, DOM IDs, image alternatives, control names, safe external windows, named navigation, and heading order. |
| `links-and-metadata.mjs` | Titles, descriptions, canonical metadata, internal routes and fragments, static targets, incoming links, duplicate titles, and sitemap coverage. |
| `duplication.mjs` | Generic self-reference, repeated editorial paragraphs, and high vocabulary overlap between pages. Shared navigation and component chrome are excluded. |
| `editorial-leakage.mjs` | Reader-visible authoring criteria, source inventories, page-ownership notes, and documentation-pipeline instructions, including leaks into Markdown, search, and LLM surfaces. |
| `machine-surfaces.mjs` | Markdown twins, search and manifest coverage, discovery files, and release-contract identity. |

## Editorial thresholds

The word and section thresholds vary by page type. They are signals, not style
law: a concise quickstart can be excellent when its examples carry the teaching,
and a conceptual tour can be intentionally code-free. Review warning clusters
in a browser before changing content.

The audit is deliberately strict about deterministic structure and deliberately
non-blocking about editorial judgment. This keeps broken navigation and stale
generated surfaces out of releases without rewarding filler text or ornamental
code.
