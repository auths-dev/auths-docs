import { JourneyPage } from "../../components/JourneyPage";

export default function VerifyReceiptPage() {
  return <JourneyPage
    eyebrow="Start · operators"
    title="Verify what happened"
    description="Check cryptographic evidence locally, begin with an opaque or safe summary view, and disclose sensitive detail only to an authorized viewer."
    source="/start/verify-receipt.md"
    steps={[
      { title: "Load untrusted receipt bytes", body: <p>Receipt input is ordinary bounded data until native parsing and signature verification succeeds.</p> },
      { title: "Verify commitments and outcome", body: <p>Bind the receipt to authority, command, context, plan, signer, and observed execution outcome.</p> },
      { title: "Select an authorized view", body: <p>Unauthorized viewers receive an opaque projection. Summary and full projections require explicit disclosure material.</p> },
    ]}
    security={<p>Transport encryption protects data in motion. Receipt disclosure separately controls what verified information a caller may learn after delivery.</p>}
    next={{ href: "/concepts", label: "Understand the five nouns" }}
  />;
}
