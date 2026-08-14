# Read receipt summary

`GET /v1/receipts/{receipt_id}` returns a bounded, inert projection without
exposing full receipt material by default.

- Stable identity: `auths.endpoint.receipt-summary/1`
- Request body: none
- Outcomes: `completed`, `not-found`
