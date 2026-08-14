# Trust-root error

Contain an incorrect, expired, unavailable, or compromised trust root.

## Owner and severity

Security incident commander with identity and application trust owners

## Preconditions

Declare the incident, preserve the exact runtime release and configuration identity, restrict changes to the incident owner, and capture the first affected execution references before taking recovery action.

## Tested commands

Run the release-qualified scenario shown below against an isolated environment first. In production, use only the same typed health, version, verify, resume, summary, and disclosure operations for the recorded execution references.

## Run the qualified path

Tested scenario: `auths.scenario.identity-swap/1`.

## Expected observations

Previously valid evidence changes outcome, an unplanned root appears, bundles are stale, resolver results diverge, or suite labels mismatch.

## Stop conditions

Stop affected verification and execution audiences. Do not enable trust-all, disable freshness, or silently try alternate roots.

## Rollback or resume

Pin the last known-good context or install a reviewed replacement with explicit overlap; rerun positive and negative identity fixtures.

## Reconciliation

Reverify affected decisions where evidence permits and identify any execution accepted under the wrong context.

## Evidence retention

Retain bounded decision and execution receipts, journal transitions, configuration identities, operator actions, relevant provider references, and disclosure decisions according to the incident evidence policy.

## Escalation

Escalate when ownership is unclear, evidence is incomplete, state and provider results disagree, trust or custody may be compromised, or the documented recovery cannot prove it preserves replay and budget invariants.

_Page identity: auths.page.operations.incidents.trust-root/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

