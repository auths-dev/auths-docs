# Approval-bound plans

Bind threshold or ordered approval to the exact operations, bytes, and order under review.

## The path at a glance

1. Construct exact plan
2. Commit members + order
3. Collect bound approvals
4. Authorize each sealed command
5. Record partial or terminal outcome

Text equivalent: An exact ordered plan is committed, approvers sign that commitment, each member still passes authorization, and execution records partial, uncertain, cancelled, or terminal outcomes without treating approval as reusable permission.

## What remains true

- Approval is evidence about one exact plan commitment.
- Substituting a member, byte sequence, order, threshold, or approver set invalidates approval.
- Approval never bypasses authority verification or durable execution state.

## Failure branches

| Trigger | Result | Safe response |
|---|---|---|
| A plan member changes after approval | Substitution rejected | Build and approve a new plan commitment. |
| Threshold is not met | Denied | Collect the missing valid approval or cancel. |
| A provider outcome becomes unknown mid-plan | Plan is recoverable with explicit completed and uncertain members | Reconcile before any continuation. |

## Use this when

Several exact operations require threshold, ordered, or cross-organization review.

## Do not use this when

A reusable human-approved flag or broad role is sufficient for the actual risk model.

## Continue from here

- [Cross-company authority](/get-started/paths/cross-company) — Authorize one cross-company operation without a shared identity provider, root key, or cloud account.
- [Authority](/authority) — Create, narrow, execute, recover, and verify exact permission for an application effect.

_Page identity: auths.page.authority.approval-plans/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

