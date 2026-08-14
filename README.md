# Auths Documentation Prototype

This repository is the visual and authoring prototype for `docs.auths.dev`.
It deliberately stops before AP-SPEC-040 implementation: no generated SDK
reference, release contract ingestion, cross-repository automation, search
index, or deployment qualification exists yet.

The current template proves four things:

- a concrete design language for Auths documentation;
- a product-led landing page with progressive disclosure;
- MDX as an authoring format for technical guides; and
- synchronized Rust, TypeScript, and Python examples on one semantic page.

## Pages

- `/` — main documentation landing page
- `/guides/protect-rest-effect` — representative multi-language guide

## Local development

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Run the production build and checks:

```bash
npm run build
npm run lint
npm test
```

## Prototype decisions

Read:

- [`docs/TOOLING.md`](docs/TOOLING.md)
- [`docs/DESIGN_LANGUAGE.md`](docs/DESIGN_LANGUAGE.md)

This prototype uses Vinext/Vite for a fast preview and deploy loop while using
MDX for the representative guide. It does not silently replace AP-SPEC-040's
Astro/Starlight implementation decision. Before the full epic work begins, use
this prototype to decide which shell to carry forward; the design tokens,
components, MDX content, and interaction contract are intentionally portable.
