# Verify the proof locally

Rust uses `Verifier::verify`. TypeScript loads the effect-free verifier from
`@auths-dev/sdk/verify`. Python uses `auths.verify.verify`. All consume bounded
bytes and return a closed authorized, denied, or indeterminate outcome without
performing an application effect.
