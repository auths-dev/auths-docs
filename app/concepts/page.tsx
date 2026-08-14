import { JourneyPage } from "../components/JourneyPage";

export default function ConceptsPage() {
  return <JourneyPage
    eyebrow="Concepts"
    title="Five nouns carry the model"
    description="Actor, action, authority, outcome, and receipt are enough to begin. Profiles, custody, lifecycle, and assurance appear only when you need their depth."
    source="/concepts/index.md"
    steps={[
      { title: "Actor", body: <p>The person, workload, or agent asking to act. Identity establishes who; it does not itself grant authority.</p> },
      { title: "Action", body: <p>The exact application effect, including bytes and domain-specific bounds that must not be silently changed.</p> },
      { title: "Authority", body: <p>A proof-carrying, attenuable statement of what an actor may attempt and under which constraints.</p> },
      { title: "Outcome", body: <p>A closed completed, denied, indeterminate, or recoverable result. Unknown provider state stays unknown.</p> },
      { title: "Receipt", body: <p>Evidence binding authority, command, context, execution, and signer without forcing every viewer to see every detail.</p> },
    ]}
    security={<p>No noun silently stands in for another: identity is not authority, approval is not execution, and successful transport is not authorization.</p>}
    next={{ href: "/architecture", label: "See the system boundary" }}
  />;
}
