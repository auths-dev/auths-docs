# Move from an authorized action to one controlled effect

The central Auths product workflow is not “check a policy, then run the original
request.” The original request is untrusted. Auths verifies canonical action
bytes, creates an opaque native-owned command, reserves execution state, and
lets a closed profile derive the provider operation from that command.

## See the complete boundary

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

The recipe is intentionally small, but it tests both sides of the boundary. An
allowed MCP tool completes and yields a receipt. An undeclared tool is denied,
and the provider-call counter proves the handler was not entered.

## Follow the order that protects the effect

```text
canonical request
  -> verify authority and exact action
  -> apply local execution gates
  -> durably reserve identity and budget
  -> mint opaque profile command
  -> acquire least-privilege credential
  -> enter closed provider gateway
  -> classify result
  -> persist execution receipt
```

Changing this order changes the security claim. In particular, provider
credentials should not be acquired before authorization and durable
reservation, and provider input should not be reconstructed from the original
JSON after verification.

## What a closed profile owns

A profile is an exact-action contract for one coherent effect domain. It owns:

- canonical action bytes and hard bounds;
- the permission and resource vocabulary;
- decoding from verified action to an opaque command;
- provider request construction;
- credential timing and least-privilege scope;
- outcome classification and reconciliation; and
- receipt claims specific to that effect.

The current public SDK workflow qualifies `auths.mcp/1`. A demo that calls a
cloud, payment, database, or infrastructure provider is not automatically a
qualified generic profile.

## Denial happens before provider entry

If the permission, resource, body commitment, audience, challenge, validity,
status, assurance, delegation chain, or local policy fails, no command is
available to the gateway. The provider is not a second authorization layer
that Auths relies on to catch mistakes.

Indeterminate results also stop before provider entry. Supply the missing
trustworthy fact and begin a new attempt; never treat temporary uncertainty as
permission.

## Separate provider failure from authorization failure

Once the gateway begins the remote effect, a timeout or connection failure is
not a denial. The provider might have applied the operation even if the caller
did not receive the response. The runtime must retain that uncertainty and
require profile-specific reconciliation.

Blind retry is safe only when the recorded outcome says no effect could have
occurred. Otherwise resume the same execution identity and reconcile it.

## Production checklist

Before this boundary protects a real effect:

- substitute durable atomic state for in-memory development state;
- use non-exporting production custody;
- pin the SDK, runtime contract, profile, and adapter versions;
- keep provider credentials and endpoints out of public action payloads;
- prove request equality at the gateway boundary;
- test crash points before and after provider delivery;
- retain decision, execution, and reconciliation evidence; and
- emit redacted telemetry that distinguishes authorization from execution.

Auths does not make a remote provider transactional with your local store. It
makes that gap explicit and recoverable.

## Continue

- [Delegate the same authority more narrowly](/guides/delegate-agent)
- [Handle replay and provider uncertainty](/guides/replay-recovery-and-provider-unknown)
- [Understand receipts and disclosure](/guides/receipts-and-disclosure)
- [Build a production integration](/guides/production-integration)
