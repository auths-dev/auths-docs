import { JourneyPage } from "../components/JourneyPage";

export default function OperationsPage() {
  return <JourneyPage
    eyebrow="Operations"
    title="Run Auths fail-closed"
    description="Production operations preserve replay, budget, recovery, custody, and receipt state across failures instead of translating uncertainty into success."
    source="/operations/index.md"
    steps={[
      { title: "Protect durable state", body: <p>Use atomic replay, budget, lifecycle, and receipt stores shared by every runtime instance.</p> },
      { title: "Keep keys outside the runtime", body: <p>Use a custody port backed by KMS, HSM, or another isolated signer. The runtime receives signatures, not private keys.</p> },
      { title: "Observe closed outcomes", body: <p>Alert on denials, indeterminate decisions, recoverable executions, store unavailability, and provider-unknown results separately.</p> },
      { title: "Reconcile before retry", body: <p>Resume or recover using exact execution references. Never repeat an ambiguous external mutation as a fresh request.</p> },
    ]}
    security={<p>Health endpoints, logs, metrics, and support bundles expose bounded operational facts without leaking authority, receipt bodies, provider credentials, or key material.</p>}
    next={{ href: "/reference/sdk", label: "Open the SDK reference" }}
  />;
}
