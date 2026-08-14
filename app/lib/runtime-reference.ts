import { parseBashSnippet, type BashSnippet } from "./bash-snippets";

export type RuntimeEndpoint = Readonly<{
  id: `auths.endpoint.${string}/${number}`;
  slug: string;
  method: "GET" | "POST";
  path: `/v1/${string}`;
  title: string;
  description: string;
  maxBodyBytes: number;
  outcomes: readonly ("completed" | "denied" | "indeterminate" | "recoverable" | "not-found")[];
  curl: BashSnippet;
  response: string;
}>;

export const runtimeEndpoints: readonly RuntimeEndpoint[] = Object.freeze([
  {
    id: "auths.endpoint.health/1",
    slug: "health",
    method: "GET",
    path: "/v1/health",
    title: "Health",
    description: "Read liveness without authority, custody, provider, or state mutation.",
    maxBodyBytes: 0,
    outcomes: ["completed"],
    curl: parseBashSnippet(`curl \\
  https://auths.example/v1/health`),
    response: `{
  "status": "ok",
  "version": "1.0.0-rc.1"
}`,
  },
  {
    id: "auths.endpoint.authorities/1",
    slug: "create-authority",
    method: "POST",
    path: "/v1/authorities",
    title: "Create authority",
    description: "Parse a bounded authority request and create exact authority.",
    maxBodyBytes: 65_536,
    outcomes: ["completed", "denied", "indeterminate"],
    curl: parseBashSnippet(`curl \\
  https://auths.example/v1/authorities \\
  --request POST \\
  --header 'content-type: application/json' \\
  --data @authority.json`),
    response: `{
  "kind": "completed",
  "authorityId": "auth_018f",
  "uses": 1
}`,
  },
  {
    id: "auths.endpoint.executions/1",
    slug: "execute",
    method: "POST",
    path: "/v1/executions",
    title: "Execute a sealed command",
    description: "Authorize, reserve, and submit one exact effect through a closed gateway.",
    maxBodyBytes: 262_144,
    outcomes: ["completed", "denied", "indeterminate", "recoverable"],
    curl: parseBashSnippet(`curl \\
  https://auths.example/v1/executions \\
  --request POST \\
  --header 'content-type: application/json' \\
  --data @execution.json`),
    response: `{
  "kind": "completed",
  "receiptId": "rcpt_018f",
  "usesConsumed": 1
}`,
  },
  {
    id: "auths.endpoint.execution-resume/1",
    slug: "resume",
    method: "POST",
    path: "/v1/executions/{execution_id}/resume",
    title: "Resume execution",
    description: "Continue one recoverable execution without creating a fresh mutation.",
    maxBodyBytes: 65_536,
    outcomes: ["completed", "denied", "indeterminate", "recoverable", "not-found"],
    curl: parseBashSnippet(`curl \\
  https://auths.example/v1/executions/ex_018f/resume \\
  --request POST`),
    response: `{
  "kind": "completed",
  "executionId": "ex_018f",
  "resumed": true
}`,
  },
  {
    id: "auths.endpoint.receipt-summary/1",
    slug: "receipt-summary",
    method: "GET",
    path: "/v1/receipts/{receipt_id}",
    title: "Read receipt summary",
    description: "Return a bounded receipt projection without exposing full receipt material.",
    maxBodyBytes: 0,
    outcomes: ["completed", "not-found"],
    curl: parseBashSnippet(`curl \\
  https://auths.example/v1/receipts/rcpt_018f`),
    response: `{
  "kind": "summary",
  "outcome": "completed",
  "receiptId": "rcpt_018f"
}`,
  },
]);
