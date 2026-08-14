# Application resolvers

Adapt an application directory or key registry through a narrow resolver port.

## Ownership boundary

The application resolver owns authentication, issuance, rotation, and account or workload lifecycle. Auths owns parsing the bounded projection and using it only under explicit trusted context.

## Data flow

A bounded lookup key and the resolver's typed verification result is resolved into method- and suite-labelled public verification material. That bounded result can authenticate signed application bytes without constructing authority.

## Secrets

Private keys, refresh tokens, client secrets, and provider credentials stay in their existing custody systems. Auths identity evidence is public or explicitly bounded verification input.

## State

The resolver owns freshness and caching. The verifier receives the selected evidence and time as inputs rather than reaching into ambient identity state.

## Failure ownership

Unknown issuers, stale evidence, unsupported suites, mismatched methods, ambiguous subjects, and resolver errors are closed outcomes. Authentication never implies authority.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Limitations

Auths does not become the identity provider and does not ship every possible adapter. Applications own adapter choice and trust policy behind the stable port.

_Page identity: auths.page.identity-trust.sources.resolvers/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

