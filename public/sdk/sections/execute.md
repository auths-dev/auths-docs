# Execute through a closed gateway

TypeScript and Python use `Auths.execute` with exactly one profile action or
ordered plan plus its closed provider. Rust runtimes implement the typed
`ProofExchangeService` boundary. Provider credentials remain unreachable until
native authorization and durable reservation succeed.

The result preserves completed, denied, indeterminate, and recoverable states.
