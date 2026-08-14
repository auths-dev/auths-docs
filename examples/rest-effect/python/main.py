from auths import development, mcp


async with development.create_auths(authority=mcp.allow_tools(["refund.create"])) as auths:
    result = await auths.execute(
        action=mcp.call_tool(name="refund.create", arguments={"refund": "rf_82k"}),
        provider=provider,
    )
    print(result.kind)
