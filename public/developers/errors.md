# Outcomes and errors

Respond safely to denied, indeterminate, recoverable, provider-unknown, invalid, and internal results.

## Closed outcomes preserve what is known

Denied means the request must change. Indeterminate means a required decision input was unavailable. Recoverable means resume the same opaque reference. Provider-unknown means reconcile before retrying.

## Never flatten uncertainty into an exception retry

Blind retry can repeat a real-world effect. Keep outcome class, correlation evidence, and the permitted next action together.

_Page identity: auths.page.developers.errors/1 · Contract digest: 14b2d4439129915287da91cf3d57783fef00766c00606e63f95e270ca8a342e3_

