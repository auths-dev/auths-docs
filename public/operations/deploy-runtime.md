# Deploy the runtime

Deploy the runtime as a small HTTPS control boundary around durable state and provider gateways.

## Outcome

A production caller reaches one authenticated HTTPS origin while signers, stores, trust resolvers, and provider credentials remain private dependencies.

## Before you begin

Provision TLS, a supported runtime release, durable transactional state, signer custody, trust and status inputs, a closed provider gateway, monitoring, backups, and an operator recovery path.

## Build the bounded path

Pin the release and contract digest, apply configuration, prove dependency readiness, execute the installed runtime scenario, verify the receipt from another process, and deny direct provider access from callers.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Success means

Health and readiness are distinct, every dependency is observable, execution succeeds once, and rollback plus resume exercises pass.

## Fail closed

Do not accept traffic when state, custody, trust, gateway, or release identity is unknown. Never expose the gateway credential as a caller fallback.

## Continue

Configure each dependency and establish service-level signals.

_Page identity: auths.page.operations.deploy/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

