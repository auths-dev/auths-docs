from auths import development, mcp


async with await development.create_auths(authority=mcp.allow_tools(["refund.create"])) as auths:
    result = await auths.execute(
        action=mcp.call("refund.create", {"refund": "rf_82k"}),
        provider=provider,
    )
    print(result.kind)
