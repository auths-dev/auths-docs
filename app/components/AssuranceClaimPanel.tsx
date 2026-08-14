import type { AssuranceClaim } from "../lib/content-graph";

export function AssuranceClaimPanel({ claim }: { claim: AssuranceClaim }) {
  return <article className="assurance-claim">
    <div className="assurance-claim-heading"><code>{claim.id}</code><span data-status={claim.status}>{claim.status}</span></div>
    <p>{claim.statement}</p>
    <dl>
      <div><dt>Evidence</dt><dd><code>{claim.evidence}</code></dd></div>
      <div><dt>SHA-256</dt><dd><code>{claim.evidenceSha256}</code></dd></div>
      <div><dt>Reproduce</dt><dd>{claim.reproduction.map((command) => <code key={command}>{command}</code>)}</dd></div>
      <div><dt>Scope</dt><dd>{claim.scope}</dd></div>
      <div><dt>Limitation</dt><dd>{claim.limitation}</dd></div>
    </dl>
  </article>;
}
