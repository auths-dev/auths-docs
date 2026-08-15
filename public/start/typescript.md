# Protect one exact action in TypeScript

In this quickstart you will place a small provider function behind Auths. The
application will execute an allowed `publish_report` action, verify the receipt,
then attempt `delete_report`. The second operation must be denied before the
provider is entered.

The example uses the development composition and the currently qualified
public profile, `auths.mcp/1`. It is a local learning path, not a production
deployment template.

## Before you run it

The intended public package and install command are:

```bash
# Install the pinned SDK candidate.
npm install @auths-dev/sdk
```

The package includes its WebAssembly implementation; the consumer does not need
a Rust toolchain. **Publication is currently blocked**, so treat this page as a
repository preview until the package capability record says otherwise. Until
then, run the embedded recipe through the pinned product repository rather than
assuming the registry command will resolve.

The example deliberately imports from `/verify`,
`/integrations`, and `/profiles`. The package root does not flatten those
boundaries.

## Run the maintained recipe

The block below comes from the Auths product repository. Its expected outcome
is declared by the product recipe manifest.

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

## Read the outcome as an enforcement trace

The important result is not merely that the first call completed. The recipe
also counts provider entries. After one allowed action and one undeclared
action, the count remains one.

That establishes the useful boundary:

1. `mcp.allowTools` defines the local development authority.
2. `mcp.callTool` creates the profile-owned action shape.
3. `auths.execute` verifies and reserves that exact action.
4. The MCP profile decodes the verified action into a closed command.
5. Only then can the named provider handler run.

The denied action does not invoke a fallback handler, reach a generic HTTP
client, or depend on the provider to reject it.

## Change something that matters

After the unmodified recipe succeeds, add the undeclared tool to the provider's
tool map but **not** to the authority. Run it again. The result should remain
denied and the new handler must not run. Provider availability is not
authority.

Then change the arguments of the allowed action while keeping a previously
authorized proof or execution reference. Exact action binding should prevent
the changed bytes from inheriting the earlier decision.

Stop if an undeclared handler is entered. That is an enforcement failure, not
an acceptable example difference.

## Development versus production

The development composition owns ephemeral signing keys and in-memory replay
state. Restarting it discards state. A production integration must provide:

- durable atomic reservation across its deployment scope;
- non-exporting signer custody;
- a qualified closed profile and gateway;
- credential acquisition after authorization and reservation;
- reconciliation for ambiguous provider outcomes; and
- durable receipt retention with deliberate disclosure controls.

Do not put a provider credential in the untrusted action or expose a generic
provider callback as the production effect boundary.

## Continue

- [Understand exact execution](/guides/execute-exact-action)
- [Delegate narrower authority to an agent](/guides/delegate-agent)
- [Plan a production integration](/guides/production-integration)
- [Inspect the TypeScript SDK reference](/reference/typescript)
