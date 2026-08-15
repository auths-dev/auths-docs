# Ask Auths for a decision without executing anything

Verification is the safest integration surface when another system already
creates the proof and action. You supply three bounded byte strings and receive
an inert result. The verifier does not read a clock, fetch a key, contact a
provider, claim replay state, or write a receipt.

## Supply all three inputs explicitly

| Input | Owner | Why it is separate |
| --- | --- | --- |
| Proof bundle | Prover or transport | Carries grants, signed actions, plans, evidence, and references |
| Canonical action | Application profile | Defines the exact effect meaning being checked |
| Trusted context | Verifier | Defines local roots, time, accepted adapters, status, assurance, obligations, and limits |

The proof cannot smuggle a new root into the context or select a more
permissive executable adapter configuration.

## Run the portable recipe

> Product-owned recipe `02-verify-authority` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `authorized`. This projection does not synthesize example output.

### TypeScript recipe

Source: [`bindings/recipes/typescript/02-verify-authority.ts`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/typescript/02-verify-authority.ts) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Prepare the verifier

Load the fixture reader and the effect-free verifier entry point.

_Pinned source lines 1–5; no output is synthesized._

```ts
import { readFile } from "node:fs/promises";
import { loadVerifier } from "@auths-dev/sdk/verify";

const fixture = process.env.AUTHS_RECIPE_FIXTURE;
if (fixture === undefined) throw new Error("AUTHS_RECIPE_FIXTURE is required");
```

#### Step 2: Load all three canonical inputs

Read proof, action, and trusted-context bytes independently; none is inferred from another.

_Pinned source lines 6–10; no output is synthesized._

```ts
const [proof, action, context] = await Promise.all([
  readFile(`${fixture}/workflow.proof.cbor`),
  readFile(`${fixture}/workflow.action.cbor`),
  readFile(`${fixture}/workflow.context.cbor`),
]);
```

#### Step 3: Require an authorized verdict

Verify the exact tuple and stop unless the result is explicitly authorized.

_Pinned source lines 11–13; no output is synthesized._

```ts
const verifier = await loadVerifier();
const verified = verifier.verify(proof, action, context);
if (verified.kind !== "authorized") throw new Error(`unexpected verdict: ${verified.kind}`);
```

#### Step 4: Prove changed bytes do not inherit authority

Flip one action byte, accept either bounded parse rejection or a non-authorized verdict, and assert fail-closed behavior.

_Pinned source lines 14–23; no output is synthesized._

```ts
const changed = action.slice();
changed[changed.length - 1] ^= 1;
let changedRejected = false;
try {
  changedRejected = verifier.verify(proof, changed, context).kind !== "authorized";
} catch {
  changedRejected = true;
}
if (!changedRejected) throw new Error("mutated action remained authorized");
console.log(JSON.stringify({ recipe: "02-verify-authority", outcome: verified.kind, changedRejected }));
```

### Python recipe

Source: [`bindings/recipes/python/02_verify_authority.py`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/python/02_verify_authority.py) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Prepare the verifier

Load the filesystem inputs and the effect-free Python verifier.

_Pinned source lines 1–8; no output is synthesized._

```python
from __future__ import annotations

import json
import os
from pathlib import Path

from auths.verify import verify
```

#### Step 2: Load all three canonical inputs

Read proof, action, and trusted-context bytes from the maintained fixture.

_Pinned source lines 10–13; no output is synthesized._

```python
root = Path(os.environ["AUTHS_RECIPE_FIXTURE"])
proof = (root / "workflow.proof.cbor").read_bytes()
action = (root / "workflow.action.cbor").read_bytes()
context = (root / "workflow.context.cbor").read_bytes()
```

#### Step 3: Require an authorized verdict

Verify the exact tuple and stop unless the result is explicitly authorized.

_Pinned source lines 14–16; no output is synthesized._

```python
verified = verify(proof, action, context)
if verified.kind != "authorized":
    raise RuntimeError(f"unexpected verdict: {verified.kind}")
```

#### Step 4: Prove changed bytes do not inherit authority

Mutate the action, require rejection, and emit only the recipe's declared verdict and mutation result.

_Pinned source lines 17–33; no output is synthesized._

```python
changed = bytearray(action)
changed[-1] ^= 1
try:
    changed_rejected = verify(proof, bytes(changed), context).kind != "authorized"
except (TypeError, ValueError):
    changed_rejected = True
if not changed_rejected:
    raise RuntimeError("mutated action remained authorized")
print(
    json.dumps(
        {
            "recipe": "02-verify-authority",
            "outcome": verified.kind,
            "changedRejected": changed_rejected,
        }
    )
)
```

The recipe first verifies the canonical fixture and requires an authorized
result. It then changes one byte of the action and requires rejection. The
changed action never inherits the earlier decision just because most of its
bytes are identical.

## Use the three-way result correctly

An authorized result means that the proof covers the exact action under the
exact context. A denied result means supplied facts establish a failure, such
as widened delegation or an action-body mismatch. An indeterminate result
means a required trustworthy fact was not established, such as missing status
or an unsupported adapter.

Denied and indeterminate are different diagnostic states but have the same
execution consequence: **do not execute**.

Do not translate indeterminate to success because an external dependency is
temporarily unavailable. Instead, acquire the missing bounded fact, construct
a new trusted context, and run verification again.

## Keep inspection inert

The language bindings expose decisions and safe projections, not a serializable
`VerifiedAction` that arbitrary application code can mint or replay. This makes
verification useful in browsers, audit tools, policy previews, and separate
verification services without accidentally handing them an effect-capable
object.

If the application later needs to execute, pass the original inputs through a
product workflow that owns replay, budgets, local policy, profile decoding,
and provider entry. Do not treat `result.kind === "authorized"` as a license to
execute an unverified request object.

## Retry and provider reachability

Pure verification is safe to repeat with identical inputs. It cannot reach a
provider and has no remote side effect. Repeating it does not, however, refresh
the facts inside the trusted context. A stale status snapshot remains stale
until the application explicitly supplies a newer one.

Malformed, non-canonical, unsupported, and oversized inputs fail closed with a
typed outcome or input error. Do not fall back to a looser decoder.

## Production considerations

Pin the SDK artifact and ABI, construct contexts through maintained typed
builders, and bind the expected executable registry configuration. Set limits
below protocol hard maxima where your deployment can. Obtain live identity or
status evidence outside the deterministic kernel, then include bounded,
provenance-aware snapshots as explicit inputs.

Keep proof bytes, signatures, and application bodies out of ordinary logs.
Stable stage/code values and commitments are usually sufficient for
observability.

## Continue

- [Understand the verification stages](/guides/verification-model)
- [Execute one exact action](/guides/execute-exact-action)
- [Handle decisions and recovery](/guides/replay-recovery-and-provider-unknown)
- [Verification model](/guides/verification-model)
