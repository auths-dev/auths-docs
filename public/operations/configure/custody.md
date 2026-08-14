# Configure key custody

Keep signing material non-exportable and observable without logging secrets.

## The runtime asks a signer; it does not own key bytes

Use a custody adapter that returns suite-labelled public descriptors and signs bounded requests. Private material must remain inside the selected HSM, KMS, enclave, or application-owned signer.

_Page identity: auths.page.operations.custody/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

