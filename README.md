# Auths Documentation

This repository builds the public `docs.auths.dev` experience from an immutable,
checksum-addressed release bundle produced by `auths-dev/auths-proof`.

The product contract is:

- begin with outcomes and five stable verbs;
- progressively disclose protocol and operational depth;
- generate reference facts from installed SDK and runtime artifacts;
- synchronize Rust, TypeScript, and Python examples by scenario identity; and
- publish equivalent HTML and canonical Markdown for people and agents.

## Pages

- `/` — main documentation landing page
- `/get-started/quickstarts/local-rest-effect` — representative multi-language quickstart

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

## Architecture decisions

Read:

- [`docs/TOOLING.md`](docs/TOOLING.md)
- [`docs/DESIGN_LANGUAGE.md`](docs/DESIGN_LANGUAGE.md)

The site is static-first and MDX-authored. Release facts enter only through a
strict bounded bundle parser. The site has no production database, no provider
credentials, and no runtime authority. Client JavaScript is reserved for search,
navigation state, synchronized language selection, and copy actions.
