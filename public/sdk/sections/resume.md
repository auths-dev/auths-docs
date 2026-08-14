# Resume without repeating the effect

Continue the exact recoverable execution represented by an SDK-minted opaque
reference. Resume preserves the original authority, command, durable
reservation, and provider-observation state.

TypeScript uses `Auths.resume`, Python uses `Auths.resume`, and the Rust MCP
session exposes its typed recovery operation. A caller cannot manufacture a
reference for a different command.
