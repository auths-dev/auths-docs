# Provider unknown

Resolve an execution whose provider outcome is unknown without repeating the effect.

## Owner and severity

Application incident commander with provider gateway owner

## Preconditions

Declare the incident, preserve the exact runtime release and configuration identity, restrict changes to the incident owner, and capture the first affected execution references before taking recovery action.

## Tested commands

Run the release-qualified scenario shown below against an isolated environment first. In production, use only the same typed health, version, verify, resume, summary, and disclosure operations for the recorded execution references.

## Run the qualified path

Tested scenario: `auths.scenario.recovery/1`.

## Expected observations

The runtime reserved authority and contacted the provider, but timeout, disconnect, or ambiguous response prevents a terminal classification.

## Stop conditions

Stop fresh Execute calls for the same business effect. Never assume timeout means failure and never mint a new idempotency key.

## Rollback or resume

Use the original execution reference, Resume, and the gateway's provider status lookup until a terminal result is evidenced or manual escalation owns the ambiguity.

## Reconciliation

Bind the reconciled provider reference and result to the original command, commit one terminal state, and issue the matching receipt.

## Evidence retention

Retain bounded decision and execution receipts, journal transitions, configuration identities, operator actions, relevant provider references, and disclosure decisions according to the incident evidence policy.

## Escalation

Escalate when ownership is unclear, evidence is incomplete, state and provider results disagree, trust or custody may be compromised, or the documented recovery cannot prove it preserves replay and budget invariants.

_Page identity: auths.page.operations.incidents.provider-unknown/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_

