import { JourneyPage } from "../../components/JourneyPage";

export default function DelegateAgentPage() {
  return <JourneyPage
    eyebrow="Start · agent builders"
    title="Delegate without widening"
    description="Give an agent a smaller, shorter-lived piece of authority. It cannot turn that authority into something broader."
    source="/start/delegate-agent.md"
    steps={[
      { title: "Describe the parent boundary", body: <p>Name the exact actions, resources, audience, expiry, uses, and delegation depth already held by the parent.</p> },
      { title: "Choose a narrower child boundary", body: <p>Remove actions or tighten bounds. Auths rejects any field that would widen the parent authority.</p> },
      { title: "Execute with the child", body: <p>The child agent presents its delegated proof. The verifier checks the complete chain before a provider credential is reached.</p> },
    ]}
    security={<p>Delegation is attenuation, not role assignment. A valid child proof still cannot authorize bytes outside the exact inherited boundary.</p>}
    next={{ href: "/start/verify-receipt", label: "Verify what happened" }}
  />;
}
