# Signer outage

Operate safely when issuance or receipt custody is unavailable.

## Owner and severity

Runtime incident commander with custody owner

## Preconditions

Declare the incident, preserve the exact runtime release and configuration identity, restrict changes to the incident owner, and capture the first affected execution references before taking recovery action.

## Tested commands

Run the release-qualified scenario shown below against an isolated environment first. In production, use only the same typed health, version, verify, resume, summary, and disclosure operations for the recorded execution references.

## Run the qualified path

Tested scenario: `auths.scenario.runtime-effect/1`.

## Expected observations

Signer calls fail, descriptors change unexpectedly, signatures cannot be verified, or audit events are missing.

## Stop conditions

Stop new issuance and any execution that cannot produce required terminal evidence. Never fall back to an embedded or unsigned key.

## Rollback or resume

Restore the configured signer or activate a prequalified descriptor according to the rotation plan; verify known messages before reopening.

## Reconciliation

Match every effect completed during the window with durable journal state and a valid terminal receipt before declaring recovery.

## Evidence retention

Retain bounded decision and execution receipts, journal transitions, configuration identities, operator actions, relevant provider references, and disclosure decisions according to the incident evidence policy.

## Escalation

Escalate when ownership is unclear, evidence is incomplete, state and provider results disagree, trust or custody may be compromised, or the documented recovery cannot prove it preserves replay and budget invariants.

_Page identity: auths.page.operations.incidents.signer-outage/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

