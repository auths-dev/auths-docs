# Documentation Tooling

## Purpose

This repository implements AP-SPEC-040. It consumes an immutable Auths release
bundle, joins generated facts with authored explanation, and produces the human
and machine-readable documentation surfaces from one typed page model.

## Current stack

| Concern | Choice | Reason |
| --- | --- | --- |
| Runtime | Node.js 22 | Matches the maintained modern JavaScript baseline |
| Package manager | npm with committed lockfile | One standard tool with deterministic installs |
| Application shell | Vinext on Vite | Fast local preview and static/worker-compatible build |
| UI | React server components plus small client islands | The language switch needs limited state; documentation remains server rendered |
| Authoring | MDX 3 | Lets prose remain readable while embedding a small allowlisted component vocabulary |
| Styling | CSS custom properties and ordinary CSS | Makes the design system explicit and portable without a component-library dependency |
| Type safety | Strict TypeScript | Keeps page and component contracts visible |
| Checks | Contract qualification, ESLint, TypeScript, build, rendered HTML tests | Rejects drift before publishing |

All dependency versions are exact in `package.json` and `package-lock.json`.

## Content shape

Human-authored technical pages use `.mdx` and render through route wrappers.
They may use only the maintained component vocabulary:

- `GuideStep`
- `GuideCallout`
- `CodeGroup`
- `ProofSummary`

`CodeGroup` synchronizes one language choice across the page and persists the
preference on the device. Reference and tested-example sources enter components
through verified release models rather than copied signatures.

## Explicit exclusions

The current product deliberately excludes:

- a runtime CMS or database;
- mutable imports from a sibling `auths-proof` checkout;
- hand-authored public signatures or endpoint inventories;
- credentials, effects, or analytics in documentation tools; and
- unqualified deployment from an unverified release bundle.

## Framework decision

The production foundation is Vinext on Vite with React server components and
small client components. The prototype proved the required layouts and language
state in this stack, and the completed contract, reference, Markdown, search,
and release checks now qualify the same implementation. Keeping that foundation
avoids a framework rewrite while preserving strict source ownership and an
immutable build input.
