# Execute a sealed command

`POST /v1/executions` authorizes, reserves, and submits one exact effect through
a closed gateway. Successful HTTP delivery is never treated as authorization.

- Stable identity: `auths.endpoint.executions/1`
- Maximum body: 262,144 bytes
- Outcomes: `completed`, `denied`, `indeterminate`, `recoverable`
