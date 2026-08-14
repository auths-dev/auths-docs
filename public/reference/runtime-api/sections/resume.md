# Resume execution

`POST /v1/executions/{execution_id}/resume` continues the same recoverable
execution without creating a fresh mutation or consuming unrelated authority.

- Stable identity: `auths.endpoint.execution-resume/1`
- Maximum body: 65,536 bytes
- Outcomes: `completed`, `denied`, `indeterminate`, `recoverable`, `not-found`
