let result = auths_sdk::verify::verify_receipt(&receipt_bytes, &verification_input)?;
assert!(result.is_authorized());
