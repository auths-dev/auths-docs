import { PageActions } from "../../components/PageActions";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { runbooks } from "../../lib/runbooks";

export default function Page() {
  return <div className="site-frame"><SiteHeader compact /><main className="editorial-page"><header className="editorial-hero"><p className="kicker">Operations</p><h1>Incident response runbooks</h1><p>Stop, preserve evidence, reconcile, recover, and escalate without widening authority.</p><PageActions source="/operations/incident-response.md" /></header><div className="runbook-grid">{runbooks.map((runbook) => <article id={runbook.id} key={runbook.id}><div><span>{runbook.severity}</span><h2>{runbook.title}</h2></div><dl><div><dt>Stop</dt><dd>{runbook.stop}</dd></div><div><dt>Observe</dt><dd>{runbook.observe}</dd></div><div><dt>Recover</dt><dd>{runbook.recover}</dd></div><div><dt>Never</dt><dd>{runbook.never}</dd></div></dl></article>)}</div></main><SiteFooter /></div>;
}
