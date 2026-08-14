import type { ReactNode } from "react";

export function GuideStep({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <section className="guide-step">
      <div className="step-heading">
        <span>{number}</span>
        <h2>{title}</h2>
      </div>
      <div className="step-body">{children}</div>
    </section>
  );
}

export function GuideCallout({ kind = "note", title, children }: { kind?: "note" | "security" | "success"; title: string; children: ReactNode }) {
  return (
    <aside className={`guide-callout guide-callout-${kind}`}>
      <span className="callout-icon" aria-hidden="true">
        {kind === "security" ? "◇" : kind === "success" ? "✓" : "i"}
      </span>
      <div>
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
    </aside>
  );
}

export function ProofSummary() {
  return (
    <div className="proof-summary">
      <div className="proof-summary-head">
        <span>Execution receipt</span>
        <strong><i aria-hidden="true" /> Completed</strong>
      </div>
      <dl>
        <div><dt>Authority</dt><dd>One exact REST effect</dd></div>
        <div><dt>Actor</dt><dd>support-agent</dd></div>
        <div><dt>Uses</dt><dd>1 of 1 consumed</dd></div>
        <div><dt>Outcome</dt><dd>Effect confirmed</dd></div>
      </dl>
      <div className="proof-commitments">
        <div><span>Action</span><code>7f4be29c…a44f</code></div>
        <div><span>Authority</span><code>32a681d1…81ce</code></div>
      </div>
    </div>
  );
}
