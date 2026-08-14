async with await auths.delegate(
    authority=mcp.allow_tools(["incident.read"]),
    expires_in_seconds=300,
) as child:
    print(child.authority)
