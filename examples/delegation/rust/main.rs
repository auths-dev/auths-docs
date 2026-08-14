let child = auths.delegate(mcp::allow_tools(["incident.read"])).await?;
assert!(child.authority().is_no_broader_than(auths.authority()));
