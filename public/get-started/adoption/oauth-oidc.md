# OAuth and OIDC

Keep OAuth or OIDC authentication while adding effect-specific machine authority.

## Ownership boundary

The identity provider and OAuth resource server continues to own its existing decision. Auths owns only the bounded authority and execution evidence added at the effect boundary.

## Data flow

Validated issuer, subject, audience, and freshness evidence becomes an explicit input to Auths. The application creates or selects narrow authority, executes through the protected boundary, and retains the resulting receipt.

## Secrets

Keep existing provider and identity credentials in their current custody boundary. Auths artifacts carry commitments and public verification material, never ambient provider credentials.

## State

The existing system remains authoritative for its records. Auths state tracks uses, budgets, lifecycle, reservations, recovery, and receipts for the protected effect.

## Failure ownership

A valid existing credential or approval is not sufficient by itself. Missing, expired, replayed, widened, or mismatched Auths authority fails before the provider is reached.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Limitations

This composition does not replace the adjacent system or silently translate all of its policy. Begin with one effect whose inputs and failure behavior can be stated exactly.

_Page identity: auths.page.adopt.oauth-oidc/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

