# Open an Auths session

Start from explicit authority and an explicit integration. TypeScript uses
`development.createAuths`; Python uses `development.create_auths`. Rust exposes
the native authoring and `Verifier` components beneath the product session.

The development integration uses ephemeral custody and in-memory state. A
production composition must supply qualified custody, trust, and durable state.
