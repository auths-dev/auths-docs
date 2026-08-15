use auths_proof_exchange_port::ProofExchangeService;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let result = service.submit_action(&peer, submission).await?;
    println!("{:?}", result.outcome());
    Ok(())
}
