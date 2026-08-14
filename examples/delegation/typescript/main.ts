await using child = await auths.delegate({
  authority: mcp.allowTools(["incident.read"]),
  expiresInSeconds: 300,
});
console.log(child.authority);
