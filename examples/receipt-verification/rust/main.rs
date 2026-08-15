let receipt = auths_receipts::decode_attested_execution(&receipt_bytes)?;
assert_eq!(receipt.receipt().outcome(), expected_outcome);
