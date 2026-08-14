use auths_sdk::{development, mcp};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let auths = development().authority(mcp::allow_tools(["refund.create"])).open().await?;
    let result = auths.execute(mcp::call("refund.create", br#"{"refund":"rf_82k"}"#)?).await?;
    println!("{}", result.kind());
    Ok(())
}
