import { JourneyPage } from "../components/JourneyPage";

export default function ArchitecturePage() {
  return <JourneyPage
    eyebrow="Architecture"
    title="Meaning stays in the native waist"
    description="Rust owns canonical bytes and authorization semantics. SDKs project one product vocabulary. Transports and providers remain replaceable components."
    source="/architecture/index.md"
    steps={[
      { title: "Applications describe intent", body: <p>Rust, TypeScript, and Python callers use the same five product verbs and domain profiles.</p> },
      { title: "The native core decides", body: <p>Untrusted inputs are parsed into bounded types, verified, attenuated, and resolved into a closed outcome.</p> },
      { title: "Closed gateways perform effects", body: <p>Provider credentials remain behind an executor boundary and become reachable only for an authorized sealed command.</p> },
      { title: "Receipts carry evidence", body: <p>Portable receipts support local verification, bounded inspection, audit, recovery, and selective disclosure.</p> },
    ]}
    security={<p>Changing HTTP to Iroh, Ed25519 to another suite, or one cloud provider to another does not change what authorizes an effect.</p>}
    next={{ href: "/operations", label: "Operate the runtime" }}
  />;
}
