# Auths editorial content

This directory is the active editorial layer for the Auths documentation.
Every public documentation route other than the custom homepage resolves from
this content through the canonical navigation registry.

## Authoring boundary

- MDX owns explanation, ordering, diagrams, caveats, and links between reader
  tasks.
- Product-owned recipes own runnable source. Pages embed a recipe with
  `<Recipe id="..." />`; they do not copy or rewrite it or invent output the
  product evidence did not capture.
- Product reference data owns public symbols, signatures, result variants,
  limits, and stable codes. Editorial pages link to that generated reference.
- `navigation.json` is the sole owner of routes, navigation placement, groups,
  and page ordering; file placement and frontmatter do not silently create or
  reorder navigation.

The projection supplies these source-backed components:

- `Recipe`, resolved from `auths-proof/bindings/recipes/manifest.json`, with
  optional `language="typescript"` or `language="python"` selection.
- `RepositoryExample`, resolved from a pinned `auths-proof` artifact and never
  from an editable copy in this repository.

Neither component may fabricate expected output. If its source cannot be
built and run, the page must show `Repository preview` rather than
`Qualified`, `Verified`, or `Executable`.

`code-walkthroughs.json` divides pinned source into short, explained steps. Its
line ranges must cover every non-empty source line, may not overlap, and are
validated against the pinned snapshot during projection. Ordinary Markdown
tables and generated reference tables both render through the shared
documentation table component.

## Editorial rules

Every page answers a distinct question. It must say what can reach a provider,
whether retry is safe, and what changes between development and production.
Concept chapters include a worked example and failure cases. Operational
guides include a stop condition and recovery direction.

Author-only criteria and provenance belong in `{/* MDX comments */}` at the
end of a source file. The projector removes those comments from browser,
Markdown, search, and LLM surfaces, and the editorial-leakage audit fails if
they escape.

This directory contains no compatibility aliases for the previous page graph.
The product is prelaunch, so route and content changes are direct replacements
validated by the complete site audit.
