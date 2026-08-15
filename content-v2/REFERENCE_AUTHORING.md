# Reference authoring

The active Auths reference and examples pages live under `content-v2` and are
registered in `navigation.json`.

The files follow one boundary:

- MDX owns explanation, reader choices, security guidance, and source links.
- Auths release artifacts own symbols, signatures, stable codes, registries,
  limits, runtime support, fixture counts, and other enumerated product facts.

The source-backed components are intentionally narrow:

- `GeneratedReference` renders a selected projection of a pinned product
  artifact and fails the build when the artifact is absent or malformed.
- `StableCodeTable` renders the normative code taxonomy and augments each code
  with editorially maintained safe-response guidance keyed by the exact code.
- `DemoGallery` renders a curated set of repository demos; the questions and
  grouping are editorial, while links and maturity evidence are checked
  against the pinned source tree.

None of these components may accept copied declarations or fabricated output
as fallback data. Missing structured evidence must remain visibly unavailable,
and repository-only evidence must link to the exact pinned source revision.

Use ordinary Markdown tables for editorial comparisons; the shared table
component supplies accessible semantics and presentation. Use `Recipe` or
`RepositoryExample` for maintained source. Their line ranges and explanations
are owned by `code-walkthroughs.json`, so public tutorials remain digestible
without forking product code.
