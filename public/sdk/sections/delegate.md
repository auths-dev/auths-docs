# Delegate narrower authority

TypeScript and Python use `Auths.delegate`. Rust uses
`auths_author::plan_child_grant` before invoking custody. Every child boundary
must be no broader than its parent across profile, permissions, validity,
audience, action, budget, depth, status, assurance, and critical extensions.
