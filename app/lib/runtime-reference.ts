export type RuntimeEndpoint = Readonly<{
  id: `auths.endpoint.${string}/${number}`;
  method: "GET" | "POST";
  path: `/v1/${string}`;
  title: string;
  description: string;
  maxBodyBytes: number;
  outcomes: readonly ("completed" | "denied" | "indeterminate" | "recoverable" | "not-found")[];
  curl: string;
}>;

export const runtimeEndpoints: readonly RuntimeEndpoint[] = Object.freeze([
  { id: "auths.endpoint.health/1", method: "GET", path: "/v1/health", title: "Health", description: "Read liveness without authority, custody, provider, or state mutation.", maxBodyBytes: 0, outcomes: ["completed"], curl: "curl https://auths.example/v1/health" },
  { id: "auths.endpoint.authorities/1", method: "POST", path: "/v1/authorities", title: "Create authority", description: "Parse a bounded authority request and create exact authority.", maxBodyBytes: 65_536, outcomes: ["completed", "denied", "indeterminate"], curl: "curl https://auths.example/v1/authorities \\\n  --request POST \\\n  --header 'content-type: application/json' \\\n  --data @authority.json" },
  { id: "auths.endpoint.executions/1", method: "POST", path: "/v1/executions", title: "Execute a sealed command", description: "Authorize, reserve, and submit one exact effect through a closed gateway.", maxBodyBytes: 262_144, outcomes: ["completed", "denied", "indeterminate", "recoverable"], curl: "curl https://auths.example/v1/executions \\\n  --request POST \\\n  --header 'content-type: application/json' \\\n  --data @execution.json" },
  { id: "auths.endpoint.execution-resume/1", method: "POST", path: "/v1/executions/{execution_id}/resume", title: "Resume execution", description: "Continue one recoverable execution without creating a fresh mutation.", maxBodyBytes: 65_536, outcomes: ["completed", "denied", "indeterminate", "recoverable", "not-found"], curl: "curl https://auths.example/v1/executions/ex_018f/resume --request POST" },
  { id: "auths.endpoint.receipt-summary/1", method: "GET", path: "/v1/receipts/{receipt_id}", title: "Read receipt summary", description: "Return a bounded receipt projection without exposing full receipt material.", maxBodyBytes: 0, outcomes: ["completed", "not-found"], curl: "curl https://auths.example/v1/receipts/rcpt_018f" },
]);
