from auths.verify import verify_receipt


result = verify_receipt(receipt_bytes, verification_input)
if result.kind != "authorized":
    raise RuntimeError(result.kind)
