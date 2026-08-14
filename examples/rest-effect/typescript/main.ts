import { development, mcp } from "@auths-dev/sdk";

await using auths = await development.createAuths({ authority: mcp.allowTools(["refund.create"]) });
const result = await auths.execute({
  action: mcp.callTool({ name: "refund.create", arguments: { refund: "rf_82k" } }),
  provider,
});
console.log(result.kind);
