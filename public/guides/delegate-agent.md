# Give an agent less authority than its parent

Delegation is useful when a service can perform several operations but a
specialized agent should perform only one. Auths treats every delegation edge
as an attenuation check: authority may be preserved or narrowed, never
expanded.

## Work through the maintained example

> Product-owned recipe `04-delegate-to-agent` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `completed,exact-replay,denied`. This projection does not synthesize example output.

### TypeScript recipe

Source: [`bindings/recipes/typescript/04-delegate-to-agent.ts`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/typescript/04-delegate-to-agent.ts) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Prepare the parent authority

The parent can publish or delete, while the provider exposes only the operation used in this proof.

_Pinned source lines 1–8; no output is synthesized._

```ts
import { development } from "@auths-dev/sdk/integrations";
import { mcp } from "@auths-dev/sdk/profiles";

let calls = 0;
const provider = mcp.developmentProvider({ tools: {
  async publish_report() { calls += 1; return { published: true }; },
} });
const auths = await development.createAuths({ authority: mcp.allowTools(["publish_report", "delete_report"]) });
```

#### Step 2: Delegate a narrower, expiring authority

Create an agent that can publish—but cannot inherit the parent's delete permission.

_Pinned source lines 9–15; no output is synthesized._

```ts
try {
  const agent = await auths.delegate({
    authority: mcp.allowTools(["publish_report"]),
    name: "report-agent",
    expiresInSeconds: 300,
  });
  const action = mcp.callTool({ name: "publish_report", arguments: { report: "weekly" } });
```

#### Step 3: Exercise replay and widening boundaries

Repeat the same request identity, then ask the agent for the broader undelegated action.

_Pinned source lines 16–22; no output is synthesized._

```ts
  const first = await agent.execute({ action, provider, requestId: "delegated-once" });
  const second = await agent.execute({ action, provider, requestId: "delegated-once" });
  const broader = await agent.execute({
    action: mcp.callTool({ name: "delete_report", arguments: { report: "weekly" } }),
    provider,
    requestId: "delegated-broader",
  });
```

#### Step 4: Assert one provider entry and close

Require completed, exact-replay, and denied outcomes with exactly one provider call.

_Pinned source lines 23–29; no output is synthesized._

```ts
  if (first.kind !== "completed" || second.kind !== "exact-replay" || broader.kind !== "denied" || calls !== 1) {
    throw new Error("delegated authority was not narrow and replay-safe");
  }
  console.log(JSON.stringify({ recipe: "04-delegate-to-agent", outcome: `${first.kind},${second.kind},${broader.kind}`, calls }));
} finally {
  await auths.close();
}
```

### Python recipe

Source: [`bindings/recipes/python/04_delegate_to_agent.py`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/python/04_delegate_to_agent.py) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Prepare the parent authority

Define the counted provider handler used to observe whether an effect boundary was entered.

_Pinned source lines 1–18; no output is synthesized._

```python
from __future__ import annotations

import asyncio
import json

from auths.integrations import development
from auths.profiles import mcp


async def main() -> None:
    calls = 0

    async def publish_report(_arguments, _context):
        nonlocal calls
        calls += 1
        return {"published": True}

    provider = mcp.development_provider(tools={"publish_report": publish_report})
```

#### Step 2: Delegate a narrower, expiring authority

Open the parent session and give the agent only publish authority for five minutes.

_Pinned source lines 19–27; no output is synthesized._

```python
    async with development.create_auths(
        authority=mcp.allow_tools(["publish_report", "delete_report"])
    ) as auths:
        agent = await auths.delegate(
            authority=mcp.allow_tools(["publish_report"]),
            name="report-agent",
            expires_in_seconds=300,
        )
        action = mcp.call_tool(name="publish_report", arguments={"report": "weekly"})
```

#### Step 3: Exercise replay and widening boundaries

Repeat the same request identity, then ask the agent for the broader undelegated action.

_Pinned source lines 28–38; no output is synthesized._

```python
        first = await agent.execute(
            action=action, provider=provider, request_id="delegated-once"
        )
        second = await agent.execute(
            action=action, provider=provider, request_id="delegated-once"
        )
        broader = await agent.execute(
            action=mcp.call_tool(name="delete_report", arguments={"report": "weekly"}),
            provider=provider,
            request_id="delegated-broader",
        )
```

#### Step 4: Assert one provider entry and report

Require completed, exact-replay, and denied outcomes with exactly one provider call, then emit the trace.

_Pinned source lines 39–58; no output is synthesized._

```python
        if (
            first.kind != "completed"
            or second.kind != "exact-replay"
            or broader.kind != "denied"
            or calls != 1
        ):
            raise RuntimeError("delegated authority was not narrow and replay-safe")
    print(
        json.dumps(
            {
                "recipe": "04-delegate-to-agent",
                "outcome": f"{first.kind},{second.kind},{broader.kind}",
                "calls": calls,
            }
        )
    )


if __name__ == "__main__":
    asyncio.run(main())
```

The parent can publish and delete reports. It delegates only
`publish_report` to a named agent for five minutes. The agent performs one
publish, repeats the exact request identifier, then attempts the broader delete
operation.

The expected semantic sequence is:

| Attempt | Result | Provider entries |
| --- | --- | ---: |
| First allowed publish | completed | 1 |
| Same execution identity again | exact replay | still 1 |
| Broader delete | denied | still 1 |

The replay result returns recorded completion instead of re-entering the
provider. The widening attempt stops before the provider.

## Understand every dimension that can narrow

A child grant must not broaden any inherited boundary:

- permissions;
- resources and action constraints;
- validity window;
- audiences and challenge binding;
- budget ceiling;
- remaining delegation depth;
- profile and version;
- status and assurance policy; or
- critical extensions.

An agent allowed one tool cannot obtain another merely because the provider
implements it. A shorter expiry cannot be changed back to the parent's longer
window. A child cannot replace a critical extension with an unknown or more
permissive interpretation.

## Design delegation around a job

Start with the smallest outcome the agent needs. For a report agent that might
mean one exact tool, one report namespace, one audience, a five-minute window,
one use, and no further delegation depth.

Do not give the agent a broad “automation” role and rely on prompt text to keep
it safe. Prompt instructions are not an authority boundary. Tool availability
is not an authority boundary either.

If a job changes materially, create a new delegation. Do not mutate the
meaning of an existing action or reuse an execution identifier for different
bytes.

## Handle failures safely

- A widening attempt is denied and cannot reach the provider.
- Missing required status or assurance is indeterminate and cannot execute.
- An expired delegation requires new authority; retrying the same expired
  proof will not help.
- Exact replay returns the recorded outcome and must not reacquire credentials
  or call the provider again.
- A provider-unknown result is not exact replay; resume and reconcile the same
  execution reference.

## Production concerns

Delegation does not remove the need for durable state or custody. Parent and
child grants must be authored through protected signers. Execution identities,
use counts, and budgets must be claimed atomically across the deployment scope.
Status acquisition and revocation freshness remain explicit verifier inputs.

Log bounded grant and action commitments rather than raw proof bytes. Ensure
operators can identify which parent, child, profile, action, and execution
state a denial or recovery reference belongs to without disclosing application
payloads.

## Continue

- [Authority model](/guides/authority-model)
- [Approvals and ordered plans](/guides/approvals-and-ordered-plans)
- [Replay, recovery, and reconciliation](/guides/replay-recovery-and-provider-unknown)
- [Authority model](/guides/authority-model)
