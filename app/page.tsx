import Link from "next/link";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

const starts = [
  {
    number: "01",
    eyebrow: "Application developers",
    title: "Protect one API effect",
    description:
      "Give a caller authority for one exact action, then reject replay or changed bytes.",
    href: "/get-started/quickstarts/local-rest-effect",
    cta: "Start the 10-minute guide",
  },
  {
    number: "02",
    eyebrow: "Agent builders",
    title: "Delegate without widening",
    description:
      "Let an agent do less than its parent—bounded by action, time, uses, and depth.",
    href: "/get-started/quickstarts/agent-delegation",
    cta: "Delegate to an agent",
  },
  {
    number: "03",
    eyebrow: "Security teams",
    title: "Verify what happened",
    description:
      "Read a safe receipt summary, then disclose details only to an authorized viewer.",
    href: "/get-started/quickstarts/offline-verification",
    cta: "Verify a receipt",
  },
];

const layers = [
  {
    label: "Start",
    title: "Five verbs",
    value: "create · delegate · execute · resume · verify",
  },
  {
    label: "Build",
    title: "Exact authority",
    value: "actor · action · bounds · approvals · outcome",
  },
  {
    label: "Inspect",
    title: "Evidence",
    value: "commitments · lifecycle · receipt · disclosure",
  },
];

export default function Home() {
  return (
    <div className="site-frame">
      <SiteHeader />
      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <div className="status-pill">
              <span aria-hidden="true" className="status-dot" />
              Open documentation · v1
            </div>
            <p className="kicker">Proof-carrying authority</p>
            <h1>
              Authority for the exact thing.
              <span> Nothing more.</span>
            </h1>
            <p className="hero-lede">
              Auths gives people and agents precise, portable permission to do
              one bounded thing—and leaves cryptographic evidence of what
              actually happened.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/get-started/quickstarts/local-rest-effect">
                Protect your first effect
                <span aria-hidden="true">↗</span>
              </Link>
              <a className="button button-quiet" href="#model">
                Understand the model
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-meta" aria-label="Supported SDKs">
              <span>Rust</span>
              <span>TypeScript</span>
              <span>Python</span>
              <span className="hero-meta-note">One semantic core</span>
            </div>
          </div>

          <div className="authority-demo" aria-label="Example bounded authority">
            <div className="demo-topline">
              <span>AUTHORITY / LIVE PROJECTION</span>
              <span className="demo-verified">● VERIFIED</span>
            </div>
            <div className="demo-command">
              <span className="method">POST</span>
              <code>/v1/refunds/rf_82k</code>
            </div>
            <div className="demo-grid">
              <div>
                <span>Actor</span>
                <strong>support-agent-17</strong>
              </div>
              <div>
                <span>Uses</span>
                <strong>1 of 1</strong>
              </div>
              <div>
                <span>Expires</span>
                <strong>09m 42s</strong>
              </div>
              <div>
                <span>Region</span>
                <strong>eu-west only</strong>
              </div>
            </div>
            <div className="commitment-block">
              <span>Action commitment</span>
              <code>7f4b·e29c·103a·9d81·6c20·a44f</code>
            </div>
            <div className="demo-flow" aria-label="Create, delegate, execute, verify">
              {[
                ["01", "Create"],
                ["02", "Delegate"],
                ["03", "Execute"],
                ["04", "Verify"],
              ].map(([number, label], index) => (
                <div className="demo-step" key={number}>
                  <span>{number}</span>
                  <strong>{label}</strong>
                  {index < 3 && <i aria-hidden="true">→</i>}
                </div>
              ))}
            </div>
            <div className="demo-foot">
              <span>Authority can only get narrower</span>
              <span>Fail closed</span>
            </div>
          </div>
        </section>

        <section className="start-section shell" aria-labelledby="start-heading">
          <div className="section-heading">
            <p className="kicker">Start with an outcome</p>
            <h2 id="start-heading">What are you trying to protect?</h2>
            <p>Choose a concrete result. The deeper machinery waits until you need it.</p>
          </div>
          <div className="start-grid">
            {starts.map((item) => (
              <Link className="start-card" href={item.href} key={item.number}>
                <div className="card-number">{item.number}</div>
                <p>{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <span className="card-rule" />
                <div className="card-description">{item.description}</div>
                <strong>
                  {item.cta} <span aria-hidden="true">→</span>
                </strong>
              </Link>
            ))}
          </div>
        </section>

        <section className="model-section" id="model">
          <div className="shell model-layout">
            <div className="model-copy">
              <p className="kicker kicker-light">Progressive by design</p>
              <h2>One idea, revealed at the depth you need.</h2>
              <p>
                Begin with five verbs. Descend into lifecycle, custody, profiles,
                and formal evidence without changing vocabulary or switching products.
              </p>
              <Link className="text-link text-link-light" href="/get-started/quickstarts/local-rest-effect">
                See progressive disclosure in practice <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="layer-stack">
              {layers.map((layer, index) => (
                <div className="layer-card" key={layer.label}>
                  <span className="layer-index">0{index + 1}</span>
                  <div>
                    <p>{layer.label}</p>
                    <h3>{layer.title}</h3>
                    <code>{layer.value}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="receipt-section shell" id="receipts">
          <div className="receipt-preview">
            <div className="receipt-paper">
              <div className="receipt-head">
                <span>AUTHS / RECEIPT</span>
                <span>SUMMARY</span>
              </div>
              <div className="receipt-status">Completed</div>
              <dl>
                <div><dt>Action</dt><dd>Issue one refund</dd></div>
                <div><dt>Actor</dt><dd>support-agent-17</dd></div>
                <div><dt>Outcome</dt><dd>Effect confirmed</dd></div>
                <div><dt>Disclosure</dt><dd>Bounded summary</dd></div>
              </dl>
              <div className="receipt-hash">commitment 7f4b·e29c·103a·9d81</div>
            </div>
          </div>
          <div className="receipt-copy">
            <p className="kicker">Evidence without oversharing</p>
            <h2>Know what happened. Reveal only what is appropriate.</h2>
            <p>
              Receipts bind authority, application bytes, context, and outcome.
              Start with a human-safe summary; require explicit authorization for
              sensitive detail.
            </p>
            <div className="receipt-levels">
              <div><span>01</span><strong>Opaque</strong><small>Existence only</small></div>
              <div><span>02</span><strong>Summary</strong><small>Safe operations view</small></div>
              <div><span>03</span><strong>Full</strong><small>Authorized disclosure</small></div>
            </div>
          </div>
        </section>

        <section className="closing-cta shell">
          <p className="kicker">Ten minutes to first proof</p>
          <h2>Protect one real application effect.</h2>
          <p>Use your preferred SDK. The semantics stay in the Auths core.</p>
          <Link className="button button-primary" href="/get-started/quickstarts/local-rest-effect">
            Open the guide <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
