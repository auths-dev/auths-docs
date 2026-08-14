# Depth and chain

Reason about delegation depth and the complete signed chain.

## Model

Each delegation consumes one unit of permitted depth and adds a signed link. Verification checks the root trust, every issuer-to-subject transition, every narrowing relation, and the terminal request.

## What remains true

Depth cannot be reset by changing languages, identity adapters, transports, or profiles. A chain remains valid only while every link remains valid and trusted.

## Where it fails closed

Skipped links, reordered links, broken subjects, expired parents, revoked ancestors, excessive depth, and incomparable constraints deny the terminal request.

## Continue

Keep chains short in simple systems; use explicit organizational or agent handoffs only where they add accountability.

_Page identity: auths.page.authority.delegate.depth/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

