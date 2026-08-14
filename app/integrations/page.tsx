import { PageActions } from "../components/PageActions";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

const integrations = [
  ["OAuth or OIDC", "User authentication and session context", "Exact machine authority, delegation, execution outcomes, and receipts"],
  ["SPIFFE or SPIRE", "Workload identity and attestation", "What the identified workload may do to exact application bytes"],
  ["Cedar, OPA, OpenFGA, or SpiceDB", "Context and application policy decisions", "Portable proof, attenuation, reservation, sealed execution, and evidence"],
  ["AWS STS or cloud IAM", "Short-lived provider credentials and provider enforcement", "Keep credentials behind a gateway and bind their use to an Auths command"],
  ["UCAN or Biscuit", "Delegable or attenuable authorization claims", "Profile-specific exact effects, lifecycle state, closed outcomes, and receipts where needed"],
];

export default function IntegrationsPage() {
  return <div className="site-frame"><SiteHeader compact /><main className="journey-main integration-main">
    <p className="kicker">Integrations</p><h1>Auths with the systems you already trust</h1>
    <p className="hero-lede">Auths is an authority and execution-evidence layer. It composes with identity providers, policy engines, capability formats, cloud credentials, and transports instead of pretending to replace all of them.</p>
    <PageActions source="/integrations/index.md" />
    <table className="composition-table">
      <caption className="visually-hidden">Integration ownership</caption>
      <thead><tr><th>System</th><th>It owns</th><th>Auths can add</th></tr></thead>
      <tbody>{integrations.map(([system, owns, adds]) => <tr key={system}><th scope="row">{system}</th><td>{owns}</td><td>{adds}</td></tr>)}</tbody>
    </table>
  </main><SiteFooter /></div>;
}
