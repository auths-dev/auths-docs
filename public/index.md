# Give software authority for one exact action.

Auths lets people and agents prove what they may do, execute only through a closed application boundary, and leave a verifiable receipt—without requiring a shared identity provider.

> **Prelaunch · Pre-audit · Repository preview**
>
> The SDK surface is public in the repository but package publication and production promotion remain prelaunch. Development adapters use ephemeral custody and in-memory state.

## Choose what you need to accomplish.

The protocol machinery stays below the fold until your implementation needs it.

### Execute: Perform one exact effect

Declare the action, authorize it, reserve its use, and reach the provider through a closed gateway.

[Open path](/start/typescript)

### Verify: Check authority without executing

Evaluate proof, canonical action, and trusted context without receiving an effect-capable handle.

[Open path](/guides/verify-authority)

### Delegate: Give an agent less authority

Narrow action, time, uses, budgets, and delegation depth. A child can never widen its parent.

[Open path](/guides/delegate-agent)

### Recover: Resume without repeating the effect

Preserve denial, indeterminacy, replay, recoverability, and provider uncertainty as different outcomes.

[Open path](/guides/replay-recovery-and-provider-unknown)

## Identity is not authority

None of these alone is authorization: identity, transport success, a valid signature, evidence, approval.

### Knowing who called is not the same as knowing what they may do.

- **Proof:** Signed, bounded authority and its delegation chain.
- **Evidence:** Trusted facts about identity, status, assurance, and context.
- **Control:** Deterministic verification of the exact application bytes.
- **Execution:** Stateful reservation, closed provider access, recovery, and receipts.

Core verification is deterministic and effect-free. Networks, clocks, databases, custody, replay state, and provider execution remain outside the kernel.

## Allow one tool. Prove another never reaches the provider.

This source is copied from the product-owned recipe at a pinned Auths commit. Qualification status is shown per language; the docs never fabricate a passing result.

> Product-owned recipe `03-execute-exact-action` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `completed`. This projection does not synthesize example output.

### TypeScript recipe

Source: [`bindings/recipes/typescript/03-execute-exact-action.ts`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/typescript/03-execute-exact-action.ts) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Put one handler behind a closed provider

Register the only provider operation and create development authority for that exact tool name.

_Pinned source lines 1–14; no output is synthesized._

```ts
import { verifyReceipt } from "@auths-dev/sdk/verify";
import { development } from "@auths-dev/sdk/integrations";
import { mcp } from "@auths-dev/sdk/profiles";

let calls = 0;
const provider = mcp.developmentProvider({
  tools: {
    async publish_report(input) {
      calls += 1;
      return { published: input.report };
    },
  },
});
const auths = await development.createAuths({ authority: mcp.allowTools(["publish_report"]) });
```

#### Step 2: Execute and verify the allowed action

Send the exact profile-owned action, require completion, and verify its returned receipt.

_Pinned source lines 15–22; no output is synthesized._

```ts
try {
  const completed = await auths.execute({
    action: mcp.callTool({ name: "publish_report", arguments: { report: "weekly" } }),
    provider,
    requestId: "recipe-three-success",
  });
  if (completed.kind !== "completed") throw new Error(`unexpected result: ${completed.kind}`);
  await verifyReceipt(completed.receipt);
```

#### Step 3: Deny an undeclared action before entry

Request a different tool and prove the provider-call counter did not advance.

_Pinned source lines 23–28; no output is synthesized._

```ts
  const denied = await auths.execute({
    action: mcp.callTool({ name: "delete_report", arguments: { report: "weekly" } }),
    provider,
    requestId: "recipe-three-denied",
  });
  if (denied.kind !== "denied" || calls !== 1) throw new Error("undeclared effect reached provider");
```

#### Step 4: Report the trace and close owned state

Emit the declared result and close the development runtime even when the workflow throws.

_Pinned source lines 29–32; no output is synthesized._

```ts
  console.log(JSON.stringify({ recipe: "03-execute-exact-action", outcome: completed.kind, denied: true, calls }));
} finally {
  await auths.close();
}
```

### Python recipe

> **Qualification blocked — Python source does not match the pinned public API.**
>
> The pinned recipe imports `verify_receipt` from `auths`, while the pinned installed API exports it only from `auths.verify`. The source is retained for review but must not be presented as runnable until the product recipe is corrected and re-executed.

Source: [`bindings/recipes/python/03_execute_exact_action.py`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/python/03_execute_exact_action.py) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Put one handler behind a closed provider

Register the only provider operation and count every entry into that effect boundary.

_Pinned source lines 1–19; no output is synthesized._

```python
from __future__ import annotations

import asyncio
import json

from auths import verify_receipt
from auths.integrations import development
from auths.profiles import mcp


async def main() -> None:
    calls = 0

    async def publish_report(arguments, _context):
        nonlocal calls
        calls += 1
        return {"published": arguments["report"]}

    provider = mcp.development_provider(tools={"publish_report": publish_report})
```

#### Step 2: Execute and verify the allowed action

Open the owned development session, execute the exact action, and verify its receipt.

_Pinned source lines 20–30; no output is synthesized._

```python
    async with development.create_auths(
        authority=mcp.allow_tools(["publish_report"])
    ) as auths:
        completed = await auths.execute(
            action=mcp.call_tool(name="publish_report", arguments={"report": "weekly"}),
            provider=provider,
            request_id="recipe-three-success",
        )
        if completed.kind != "completed":
            raise RuntimeError(f"unexpected result: {completed.kind}")
        verify_receipt(completed.receipt)
```

#### Step 3: Deny an undeclared action before entry

Request a different tool and prove the provider-call counter stayed at one.

_Pinned source lines 31–37; no output is synthesized._

```python
        denied = await auths.execute(
            action=mcp.call_tool(name="delete_report", arguments={"report": "weekly"}),
            provider=provider,
            request_id="recipe-three-denied",
        )
        if denied.kind != "denied" or calls != 1:
            raise RuntimeError("undeclared effect reached provider")
```

#### Step 4: Report the trace through the owned entry point

Leave the session before emitting the declared result, then run the asynchronous entry point.

_Pinned source lines 38–51; no output is synthesized._

```python
    print(
        json.dumps(
            {
                "recipe": "03-execute-exact-action",
                "outcome": "completed",
                "denied": True,
                "calls": calls,
            }
        )
    )


if __name__ == "__main__":
    asyncio.run(main())
```

## Begin with an outcome. Descend only when necessary.

- [Start](/start) — Install and complete one real workflow.
- [Guides](/guides) — Understand the model, then integrate identity, authority, execution, and recovery.
- [Examples](/examples) — Choose a production-shaped proof by the question it answers.
- [Reference](/reference) — Inspect the exact public surfaces and protocol material.
