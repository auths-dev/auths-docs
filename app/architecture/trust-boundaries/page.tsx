import { Diagram, FailurePath, SecurityCallout } from "../../components/foundation";
import { PageActions } from "../../components/PageActions";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";

export default function TrustBoundariesPage() {
  return <div className="site-frame"><SiteHeader compact /><main className="journey-main">
    <p className="kicker">Architecture · trust boundaries</p><h1>Authorization before provider entry</h1>
    <p className="hero-lede">Auths keeps identity, transport, authority, approval, custody, and execution distinct so success in one layer cannot silently authorize another.</p>
    <PageActions source="/architecture/trust-boundaries/index.md" />
    <Diagram description="An application describes exact intent. Native Auths verifies authority and reserves state. Only an authorized sealed command reaches the application-owned gateway and provider. A receipt returns along a separate evidence path.">
      <div className="trust-flow"><span>Application intent</span><i>→</i><span>Native decision</span><i>→</i><span>Durable reservation</span><i>→</i><span>Closed gateway</span><i>→</i><span>Provider</span></div>
    </Diagram>
    <SecurityCallout><p>Transport authenticates or encrypts a channel. Identity establishes a principal. Approval records consent. None of these alone creates effect-capable authority.</p></SecurityCallout>
    <FailurePath outcome="denied"><p>Available trustworthy facts prove the command is outside authority. The provider is not entered.</p></FailurePath>
    <FailurePath outcome="indeterminate"><p>A required trustworthy fact, suite, status snapshot, or store is unavailable. The runtime does not guess.</p></FailurePath>
    <FailurePath outcome="recoverable"><p>The provider may have observed the command but its final state is unknown. Resume or reconcile the original execution instead of retrying it as new.</p></FailurePath>
  </main><SiteFooter /></div>;
}
