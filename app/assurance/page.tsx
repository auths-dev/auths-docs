import { PageActions } from "../components/PageActions";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

const evidence = [
  ["Canonical fixtures", "Identical protocol bytes and outcomes across maintained languages."],
  ["Adversarial conformance", "Mutation, widening, replay, expiry, denial, indeterminate, and provider-unknown cases."],
  ["Formal qualification", "Named model claims tied to generated artifacts and reviewed assumptions."],
  ["Installed-artifact tests", "What npm and wheel consumers receive, not only workspace source behavior."],
  ["Semantic freeze", "Intentional versioned identities for meaning-bearing public surfaces."],
  ["Release provenance", "Immutable subjects, digests, builder identity, and promotion evidence."],
];

export default function AssurancePage() {
  return <div className="site-frame"><SiteHeader compact /><main className="journey-main assurance-main">
    <p className="kicker">Assurance</p><h1>Claims linked to evidence</h1>
    <p className="hero-lede">Auths distinguishes implemented behavior, repository-local evidence, qualified claims, and independently reviewed assurance. A green badge never outruns the evidence it names.</p>
    <PageActions source="/assurance/index.md" />
    <div className="assurance-list">{evidence.map(([title, body], index) => <section key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><p>{body}</p></div></section>)}</div>
  </main><SiteFooter /></div>;
}
