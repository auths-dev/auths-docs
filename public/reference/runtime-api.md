# Runtime API Reference

The HTTPS contract for the Auths production runtime. For in-process libraries,
use the SDK reference.

## Health {#auths.endpoint.health/1}

`GET /v1/health` reads liveness without authority, custody, provider, or state mutation.

## Create authority {#auths.endpoint.authorities/1}

`POST /v1/authorities` parses a bounded request and creates exact authority.

## Execute a sealed command {#auths.endpoint.executions/1}

`POST /v1/executions` authorizes, reserves, and submits one exact effect through a closed gateway.

## Resume execution {#auths.endpoint.execution-resume/1}

`POST /v1/executions/{execution_id}/resume` continues a recoverable execution without creating a fresh mutation.

## Read receipt summary {#auths.endpoint.receipt-summary/1}

`GET /v1/receipts/{receipt_id}` returns a bounded projection without exposing full receipt material.
