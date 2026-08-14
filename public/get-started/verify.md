# Verify without executing

Check authority or a receipt locally without provider access or lifecycle mutation.

## Outcome

A verifier confirms portable evidence and produces an inert decision or bounded receipt view without gaining an executable command.

## Build

Tested scenario: `auths.scenario.receipt-verification/1`.

## Disclosure boundary

Unauthorized viewers receive an opaque result. Summary and full views require the appropriate disclosure authority.

## Failure path

Tampered bytes, an unknown signer, or missing trust evidence remain rejected or indeterminate; verification never performs the underlying effect.

_Page identity: auths.page.start.verify/1 · Contract digest: 748877813ac4250d18cb846bb1c751182796c10967cc92b73c5f56f0295169a4_

