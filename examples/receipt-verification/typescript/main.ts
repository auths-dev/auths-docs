import { verifyReceipt } from "@auths-dev/sdk/verify";

const result = await verifyReceipt(receiptBytes, verificationInput);
if (result.kind !== "authorized") throw new Error(result.kind);
