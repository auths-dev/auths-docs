# Protect one exact action in Python

This path proves two things in one run: an allowed action can reach your Python
handler, and an undeclared action cannot. The maintained recipe also verifies
the completed receipt before the SDK session closes.

## Install the wheel

The intended public wheel name and install command are:

```bash
# Install the pinned wheel candidate.
pip install auths
```

Published wheels include the native implementation, so consumers do not need a
Rust compiler. **Publication is currently blocked**, so this is a repository
preview, not a claim that the command resolves from the public index today.
Run the embedded recipe against the pinned product repository until the
capability record promotes the wheel. The prelaunch repository remains the
authority for runtime and publication status.

## Run the product-owned workflow

> Product-owned recipe `03-execute-exact-action` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `completed`. This projection does not synthesize example output.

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

The example is asynchronous because provider work is asynchronous. It uses
`async with` so the session owns and closes its native resources, signers, and
development state. Applications that cannot use a context manager may close
the session explicitly, but should not leave ownership implicit.

## What the provider-call count proves

The first action names the declared `publish_report` tool and completes. The
second names `delete_report`, which is outside the configured authority. At the
end, the provider-call count is still one.

This is stronger than checking for a denied label after the fact. It proves the
denial occurred on the safe side of the effect boundary. The provider did not
need to inspect an Auths object, reverse an operation, or compensate for an
unauthorized call.

## Try the safe failure path

Keep the provider handler registered and remove the corresponding tool from
the authority. The handler must become unreachable through this Auths session.
Restoring only the handler must not restore authority; restoring the authority
is a separate, explicit change.

Do not treat a thrown provider exception as an authorization denial. A provider
exception happens after an action was allowed to enter the effect boundary.
The SDK result and recovery metadata must be used to determine whether retry is
safe.

## Know what this example does not prove

The development composition uses ephemeral custody and in-memory state. It
does not prove that two Python processes coordinate replay, that keys are
protected by an HSM or KMS, or that a remote provider effect is exactly-once.

Before production, replace development mechanisms with durable atomic state
and real custody, choose a qualified profile, keep credentials behind its
gateway, and define reconciliation for “the provider may have applied it, but
the response was lost.”

Auths is prelaunch and pre-audit. A repository recipe passing is useful
integration evidence, not an external security endorsement.

## Where to go next

- [Execute one exact action](/guides/execute-exact-action) explains the closed
  gateway in detail.
- [Replay and recovery](/guides/replay-recovery-and-provider-unknown) explains
  when not to retry.
- [Production integration](/guides/production-integration) turns the demo
  boundary into a deployment checklist.
- [Python SDK reference](/reference/python) lists the installed public modules.
