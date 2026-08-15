# Know whether another attempt is safe

Authorization can be deterministic while execution is not. A remote provider
may apply an operation and lose the response. A process may crash after
delivery but before recording completion. Treating either case as a normal
failure and retrying can perform the effect twice.

Auths keeps authorization, durable execution state, and provider observation
as separate facts so the runtime can say what is known rather than collapse
everything into success or failure.

## Start with the outcome table

| Outcome | Could the provider have been entered? | Correct response |
| --- | ---: | --- |
| denied | no | Change the action, authority, or trusted facts before trying again |
| indeterminate | no | Acquire the missing trustworthy fact, then verify anew |
| exact replay | a prior execution already finished | Return the recorded result; do not re-enter |
| recoverable | possibly | Resume the same execution reference |
| provider unknown | yes | Reconcile the same execution; do not blindly retry |

This table is more useful than a generic `retryable` boolean because it keeps
effect uncertainty explicit.

## See restart and reconciliation in one recipe

> Product-owned recipe `05-cross-organization-plan` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `completed-after-restart`. This projection does not synthesize example output.

### TypeScript recipe

Source: [`bindings/recipes/typescript/05-cross-organization-plan.ts`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/typescript/05-cross-organization-plan.ts) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Load recovery and approval tools

Import the filesystem, child-process, approval, profile, and receipt primitives used by the maintained scenario.

_Pinned source lines 1–13; no output is synthesized._

```ts
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  approval,
  ExecutionReference,
} from "@auths-dev/sdk";
import { development } from "@auths-dev/sdk/integrations";
import { mcp } from "@auths-dev/sdk/profiles";
import { decodeReceipt, encodeReceipt, verifyReceipt } from "@auths-dev/sdk/verify";
```

#### Step 2: Route the restart phases

The same source can verify a receipt, run either durable phase, or orchestrate both across process boundaries.

_Pinned source lines 15–33; no output is synthesized._

```ts
const self = fileURLToPath(import.meta.url);
const mode = process.argv[2];
const directory = process.argv[3];
type ApprovalProvider = Parameters<typeof approval.threshold>[0]["providers"][number];

if (mode === "verify") {
  const receipt = decodeReceipt(await readFile(required(directory)));
  await verifyReceipt(receipt);
  console.log(JSON.stringify({ outcome: "verified-portable-receipt" }));
} else if (mode === "phase-one") {
  await phaseOne(required(directory));
} else if (mode === "phase-two") {
  await phaseTwo(required(directory));
} else {
  const root = process.env.AUTHS_RECIPE_OUTPUT ?? await mkdtemp(join(tmpdir(), "auths-recipe-five-ts-"));
  runChild("phase-one", root);
  runChild("phase-two", root);
  console.log(JSON.stringify({ recipe: "05-cross-organization-plan", outcome: "completed-after-restart", duplicateEntries: 0 }));
}
```

#### Step 3: Model a provider-unknown outcome

The first runtime records that token rotation may have applied instead of claiming success or retrying.

_Pinned source lines 35–47; no output is synthesized._

```ts
async function phaseOne(root: string): Promise<void> {
  const auths = await development.createRecoverableAuths({
    directory: root,
    authority: mcp.allowTools(["quarantine_service", "rotate_token"]),
    approval: await planApproval(),
  });
  const provider = mcp.developmentProvider({ tools: {
    async quarantine_service() { return { quarantined: true }; },
    async rotate_token() {
      await writeFile(join(root, "provider-applied"), "applied", { flag: "wx" });
      return { effect: "possible", cause: "unknown" } as const;
    },
  } });
```

#### Step 4: Stop the ordered plan and persist recovery state

Execute the exact two-member plan, require one completed member, then persist its reference and receipt.

_Pinned source lines 48–62; no output is synthesized._

```ts
  try {
    const plan = await mcp.plan([
      mcp.callTool({ name: "quarantine_service", arguments: { region: "eu-west-2" } }),
      mcp.callTool({ name: "rotate_token", arguments: { region: "eu-west-2" } }),
    ]);
    const result = await auths.execute({ plan, provider, requestId: "incident-plan" });
    if (result.kind !== "recoverable" || result.reference === undefined || result.completedReceipts.length !== 1) {
      throw new Error("ordered plan did not stop with one completed member");
    }
    await writeFile(join(root, "reference.bin"), result.reference.encode());
    await writeFile(join(root, "typescript-receipt.json"), encodeReceipt(result.completedReceipts[0]!));
  } finally {
    await auths.close();
  }
}
```

#### Step 5: Configure reconciliation without provider re-entry

After restart, direct handler entry is an error; only the provider-specific reconcile path may classify the prior attempt.

_Pinned source lines 64–81; no output is synthesized._

```ts
async function phaseTwo(root: string): Promise<void> {
  const auths = await development.createRecoverableAuths({
    directory: root,
    authority: mcp.allowTools(["quarantine_service", "rotate_token"]),
    approval: await planApproval(),
  });
  let entries = 0;
  const provider = mcp.developmentProvider({
    tools: {
      async quarantine_service() { entries += 1; throw new Error("unexpected provider re-entry"); },
      async rotate_token() { entries += 1; throw new Error("unexpected provider re-entry"); },
    },
    async reconcile() {
      return existsSync(join(root, "provider-applied"))
        ? { effect: "applied", result: { rotated: true } } as const
        : { effect: "possible", cause: "unknown" } as const;
    },
  });
```

#### Step 6: Resume the original execution

Decode the persisted reference, reconcile to completion, verify the receipt, and never enter a provider handler twice.

_Pinned source lines 82–91; no output is synthesized._

```ts
  try {
    const reference = ExecutionReference.decode(await readFile(join(root, "reference.bin")));
    const result = await auths.resume({ reference, provider });
    if (result.kind !== "completed" || entries !== 0) throw new Error("recovery re-entered the provider");
    await verifyReceipt(result.receipt);
    await writeFile(join(root, "typescript-recovered-receipt.json"), encodeReceipt(result.receipt));
  } finally {
    await auths.close();
  }
}
```

#### Step 7: Bind two organizations to the exact plan

Require both organization-specific providers and cap the approval policy to the plan's two uses.

_Pinned source lines 93–103; no output is synthesized._

```ts
async function planApproval() {
  const providers = [approver("company-a"), approver("company-b")];
  return {
    policy: await approval.planOnce({
      policyId: "approval.cross-company-plan",
      maxUses: 2,
      requirements: ["company-a", "company-b"],
    }),
    provider: approval.threshold({ threshold: 2, providers }),
  };
}
```

#### Step 8: Echo the approval commitment

Each approval response returns the exact request identifier, transaction digest, and policy it evaluated.

_Pinned source lines 105–116; no output is synthesized._

```ts
function approver(_organization: string): ApprovalProvider {
  return {
    async approve(request) {
      return {
        requestId: request.requestId,
        transactionDigest: request.transactionDigest.slice(),
        policy: request.policy,
        decision: "approved",
      };
    },
  };
}
```

#### Step 9: Treat every phase as an owned process

Fail on an unsuccessful child phase and reject missing recovery paths.

_Pinned source lines 118–126; no output is synthesized._

```ts
function runChild(childMode: string, root: string): void {
  const result = spawnSync(process.execPath, [self, childMode, root], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || `${childMode} failed`);
}

function required(value: string | undefined): string {
  if (value === undefined || value.length === 0) throw new Error("path is required");
  return value;
}
```

### Python recipe

Source: [`bindings/recipes/python/05_cross_organization_plan.py`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/python/05_cross_organization_plan.py) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Load recovery and approval tools

Import the process, persistence, approval, profile, and receipt primitives used by the maintained scenario.

_Pinned source lines 1–17; no output is synthesized._

```python
from __future__ import annotations

import asyncio
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from auths import (
    Approval,
    ExecutionReference,
)
from auths.integrations import development
from auths.profiles import McpHandlerOutcome, mcp
from auths.verify import decode_receipt, encode_receipt, verify_receipt
```

#### Step 2: Bind two organizations to the exact plan

Each organization echoes the exact approval request, and the threshold policy requires both responses.

_Pinned source lines 20–35; no output is synthesized._

```python
class OrganizationApproval:
    def __init__(self, organization: str) -> None:
        self.organization = organization

    async def approve(self, request):
        return Approval.response(request, decision="approved")


def plan_approval():
    providers = (OrganizationApproval("company-a"), OrganizationApproval("company-b"))
    return Approval.plan_once(
        "approval.cross-company-plan",
        Approval.threshold(providers, threshold=2),
        max_uses=2,
        requirements=("company-a", "company-b"),
    )
```

#### Step 3: Model a provider-unknown outcome

The first provider records that rotation may have applied rather than claiming success or retrying.

_Pinned source lines 38–51; no output is synthesized._

```python
async def phase_one(root: Path) -> None:
    async def quarantine_service(_arguments, _context):
        return {"quarantined": True}

    async def rotate_token(_arguments, _context):
        (root / "provider-applied").write_text("applied", encoding="utf-8")
        return McpHandlerOutcome("possible", cause="unknown")

    provider = mcp.development_provider(
        tools={
            "quarantine_service": quarantine_service,
            "rotate_token": rotate_token,
        }
    )
```

#### Step 4: Construct the recoverable ordered plan

Open durable state and commit quarantine followed by rotation in one exact order.

_Pinned source lines 52–65; no output is synthesized._

```python
    async with development.create_recoverable_auths(
        directory=root,
        authority=mcp.allow_tools(["quarantine_service", "rotate_token"]),
        approval=plan_approval(),
    ) as auths:
        plan = mcp.plan(
            (
                mcp.call_tool(
                    name="quarantine_service",
                    arguments={"region": "eu-west-2"},
                ),
                mcp.call_tool(name="rotate_token", arguments={"region": "eu-west-2"}),
            )
        )
```

#### Step 5: Stop and persist recovery state

Require one completed member, then persist the execution reference and completed receipt.

_Pinned source lines 66–80; no output is synthesized._

```python
        result = await auths.execute(
            plan=plan, provider=provider, request_id="incident-plan"
        )
        if (
            result.kind != "recoverable"
            or result.reference is None
            or len(result.completed_receipts) != 1
        ):
            raise RuntimeError("ordered plan did not stop with one completed member")
        (root / "reference.bin").write_bytes(
            result.reference.to_bytes()
        )
        (root / "python-receipt.json").write_bytes(
            encode_receipt(result.completed_receipts[0])
        )
```

#### Step 6: Define reconciliation without provider re-entry

After restart, direct handler entry is an error; reconciliation inspects the provider-specific evidence.

_Pinned source lines 83–95; no output is synthesized._

```python
async def phase_two(root: Path) -> None:
    entries = 0

    async def no_reentry(_arguments, _context):
        nonlocal entries
        entries += 1
        raise RuntimeError("unexpected provider re-entry")

    async def reconcile(_execution_id, _service):
        if (root / "provider-applied").exists():
            return McpHandlerOutcome("applied", result={"rotated": True})
        return McpHandlerOutcome("possible", cause="unknown")
```

#### Step 7: Reopen the same durable runtime

Recreate the same authority and approval policy with handlers that must remain unreachable.

_Pinned source lines 96–107; no output is synthesized._

```python
    provider = mcp.development_provider(
        tools={
            "quarantine_service": no_reentry,
            "rotate_token": no_reentry,
        },
        reconcile=reconcile,
    )
    async with development.create_recoverable_auths(
        directory=root,
        authority=mcp.allow_tools(["quarantine_service", "rotate_token"]),
        approval=plan_approval(),
    ) as auths:
```

#### Step 8: Resume the original execution

Decode the persisted reference, reconcile to completion, verify the receipt, and persist it.

_Pinned source lines 108–117; no output is synthesized._

```python
        result = await auths.resume(
            reference=ExecutionReference.from_bytes((root / "reference.bin").read_bytes()),
            provider=provider,
        )
        if result.kind != "completed" or entries != 0:
            raise RuntimeError("recovery re-entered the provider")
        verify_receipt(result.receipt)
        (root / "python-recovered-receipt.json").write_bytes(
            encode_receipt(result.receipt)
        )
```

#### Step 9: Route each owned phase

Run either verification or a durable execution phase in a separate process invocation.

_Pinned source lines 120–136; no output is synthesized._

```python
def run_child(mode: str, root: Path) -> None:
    subprocess.run([sys.executable, __file__, mode, str(root)], check=True)


async def main() -> None:
    mode = sys.argv[1] if len(sys.argv) > 1 else None
    path = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if mode == "verify" and path is not None:
        verify_receipt(decode_receipt(path.read_bytes()))
        print(json.dumps({"outcome": "verified-portable-receipt"}))
        return
    if mode == "phase-one" and path is not None:
        await phase_one(path)
        return
    if mode == "phase-two" and path is not None:
        await phase_two(path)
        return
```

#### Step 10: Orchestrate both sides of the restart

Use a configured durable directory or an isolated temporary one, then run both phases in order.

_Pinned source lines 137–147; no output is synthesized._

```python
    configured = os.environ.get("AUTHS_RECIPE_OUTPUT")
    if configured is not None:
        root = Path(configured)
        root.mkdir(parents=True, exist_ok=True)
        run_child("phase-one", root)
        run_child("phase-two", root)
    else:
        with tempfile.TemporaryDirectory(prefix="auths-recipe-five-py-") as directory:
            root = Path(directory)
            run_child("phase-one", root)
            run_child("phase-two", root)
```

#### Step 11: Report the no-duplicate outcome

Emit the declared completed-after-restart result through the owned asynchronous entry point.

_Pinned source lines 148–160; no output is synthesized._

```python
    print(
        json.dumps(
            {
                "recipe": "05-cross-organization-plan",
                "outcome": "completed-after-restart",
                "duplicateEntries": 0,
            }
        )
    )


if __name__ == "__main__":
    asyncio.run(main())
```

The recipe completes the first member of an ordered plan, records uncertainty
for the second, closes the process, opens the durable state again, and resumes
from the saved execution reference. The recovery provider exposes a
reconciliation operation but its effect handlers throw if entered. Completion
with zero new entries proves recovery did not replay either member.

## Preserve one execution identity

Request identifiers, command commitments, and profile idempotency keys serve
different purposes. The durable store must atomically distinguish:

- a new execution identity;
- an exact replay of the same command; and
- a conflicting attempt that reuses an identity for different bytes.

Only an exact replay may return the recorded result. A conflict must fail
closed. Do not generate a new request identifier to escape an uncertain prior
attempt; that discards the link needed for reconciliation.

## Resume is not retry

Resume loads an authenticated, bounded reference to existing execution state.
It continues the state machine from the last durable checkpoint. It must not
re-run authorization-independent application code, reacquire a credential for
an already-entered command, or call completed plan members again.

Reconciliation asks the profile's provider adapter for fresh, operation-specific
evidence: for example, whether a token now has the expected version or whether
a rollout reached the committed object revision. A generic HTTP status check
cannot decide every domain's outcome.

## Stop conditions for operators

Stop automatic processing when:

- durable execution state is unavailable;
- the stored command commitment conflicts with the requested action;
- the profile cannot establish whether the provider applied the operation;
- fresh observation contradicts the expected postcondition; or
- reconciliation itself returns another ambiguous result.

Retain the state as unknown and escalate. Do not translate the absence of
evidence to released capacity or successful completion.

## Production requirements

In-memory development state cannot provide this guarantee across restart or
multiple hosts. A production store needs atomic compare-and-set semantics over
the entire deployment scope, durable checkpoints, unique execution identities,
and tested crash behavior.

Provider gateways need domain idempotency and a reconciliation contract.
Secret credentials must remain behind the gateway. Telemetry should record
state transitions and bounded commitments without copying provider bodies,
proofs, signatures, or credentials.

Auths does not claim that a local transaction and a remote provider effect are
atomic. It gives the application enough truthful state to recover from that
fact.

## Continue

- [Approvals and ordered plans](/guides/approvals-and-ordered-plans)
- [Receipts and disclosure](/guides/receipts-and-disclosure)
- [Production integration](/guides/production-integration)
- [Results and recovery reference](/reference/decisions-errors)
