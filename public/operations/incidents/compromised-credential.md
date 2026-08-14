# Compromised credential

Contain a compromised signer, provider, operator, or deployment credential.

## Owner and severity

Security incident commander with the credential's custody and gateway owners

## Preconditions

Declare the incident, preserve the exact runtime release and configuration identity, restrict changes to the incident owner, and capture the first affected execution references before taking recovery action.

## Tested commands

Run the release-qualified scenario shown below against an isolated environment first. In production, use only the same typed health, version, verify, resume, summary, and disclosure operations for the recorded execution references.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Expected observations

Unexpected signatures, provider calls, access logs, key exports, configuration changes, or credential use indicates possible compromise.

## Stop conditions

Disable the credential and affected gateway or issuance path. Preserve state and receipts; do not rotate blindly if it destroys attribution or recovery evidence.

## Rollback or resume

Rotate through the documented custody or provider process, install the new descriptor, requalify trust and gateway fixtures, and reopen the smallest affected scope.

## Reconciliation

Compare signed artifacts, runtime journals, provider audit logs, and receipts to identify unauthorized issuance or effects and revoke affected authority explicitly.

## Evidence retention

Retain bounded decision and execution receipts, journal transitions, configuration identities, operator actions, relevant provider references, and disclosure decisions according to the incident evidence policy.

## Escalation

Escalate when ownership is unclear, evidence is incomplete, state and provider results disagree, trust or custody may be compromised, or the documented recovery cannot prove it preserves replay and budget invariants.

_Page identity: auths.page.operations.incidents.credential/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

