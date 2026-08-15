# Keep proof of an effect without publishing its payload

An Auths receipt is portable evidence about a decision or execution. It is not
necessarily a human-readable audit report. The signed form commits to facts so
that another process or language can verify integrity, while application-owned
disclosure decides which underlying details a viewer may see.

## Distinguish the two receipt moments

| Receipt | Created when | What it can establish |
| --- | --- | --- |
| Decision receipt | After authorization and required outer gates | Which exact authority, action, context, and plan were accepted or rejected |
| Execution receipt | After the provider path reaches a recorded outcome | Which command commitment ran, how it ended, and how it relates to the decision |

A valid decision receipt does not prove that a provider effect happened. A
transport acknowledgment does not replace an execution receipt. An execution
receipt should be interpreted alongside its decision binding and profile
semantics.

The exact-action recipe verifies its completed receipt as part of the workflow:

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

## Verify before interpreting

Receipt verification checks bounded canonical bytes, identifiers, signatures,
and bindings. Inspection then returns an inert projection. It cannot recreate a
verified command, reopen a gateway, or become authority for another effect.

Treat an invalid receipt as untrusted input. Do not display its claims as
verified merely because the JSON envelope was parseable.

## Choose a disclosure view deliberately

A useful application commonly exposes three levels:

1. **Opaque public view:** validity, receipt identifiers, commitments, signer
   descriptors, timestamps, outcome class, and other non-sensitive metadata.
2. **Authorized summary:** profile-owned explanation such as “quarantined the
   Northstar service in `eu-west-2`,” without canonical payload bytes.
3. **Authorized full view:** exact canonical action and bounded provider
   evidence for incident response, audit, or dispute handling.

The signed receipt stays commitment-only. Sensitive command material can be
stored separately as encrypted disclosure material, authenticated against the
tenant and receipt identity. The inspector verifies both the receipt and the
disclosure binding before releasing a view.

This prevents the receipt stream from becoming a second database of customer
payloads, infrastructure names, report contents, or provider responses.

## Application responsibilities

Auths can produce and verify the cryptographic structures; the application
still owns:

- viewer authentication and authorization;
- encryption keys and rotation;
- retention and deletion policy;
- tenant isolation;
- redaction and field classification;
- audit access logging; and
- legal or regulatory requirements.

Do not put private keys, provider credentials, raw proofs, signatures, or
unbounded response bodies into disclosure material. A “full” view is still a
bounded profile-owned view, not an unrestricted dump.

## Failure and recovery behavior

If required receipt persistence fails before provider entry, stop without
executing. If persistence fails after the provider may have been entered, the
runtime must preserve an ambiguous or recoverable state rather than claim
denial.

If disclosure decryption or authorization fails, return the opaque verified
view or no view according to application policy. Never weaken receipt
verification because a viewer has privileged application credentials.

Receipt verification itself is effect-free and safe to repeat. Re-executing an
effect based on a receipt is not.

## Continue

- [Replay and recovery](/guides/replay-recovery-and-provider-unknown)
- [Production integration](/guides/production-integration)
- [Evidence, status, assurance, and registries](/reference/evidence-status-assurance)
- [TypeScript verification surface](/reference/typescript)
