import Link from "next/link";
import { contentPageById, runtimeOutcomes } from "../lib/content-graph";
import { pageById } from "../lib/page-graph";
import { tourByPage } from "../lib/tours";
import { PageActions } from "./PageActions";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function SemanticTourPage({ pageId }: { pageId: string }) {
  const page = contentPageById(pageId);
  const tour = tourByPage(pageId);
  return (
    <div className="site-frame tour-site">
      <SiteHeader compact />
      <main className="tour-page">
        <header className="editorial-hero">
          <p className="kicker">Concept tour</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <PageActions source={`${page.path}.md`} />
        </header>
        <section className="tour-overview" aria-labelledby="tour-overview-title">
          <div className="content-provenance">Editorial diagram · fact-backed vocabulary</div>
          <h2 id="tour-overview-title">The path at a glance</h2>
          <div className="tour-diagram" role="img" aria-label={tour.diagram.text}>
            {tour.diagram.nodes.map((node, index) => <div key={node}><span>{String(index + 1).padStart(2, "0")}</span><strong>{node}</strong>{index < tour.diagram.nodes.length - 1 && <b aria-hidden="true">→</b>}</div>)}
          </div>
          <p className="diagram-text-equivalent"><strong>Text equivalent:</strong> {tour.diagram.text}</p>
        </section>
        <section className="tour-invariants">
          <div><p className="kicker">Invariants</p><h2>What remains true</h2></div>
          <ol>{tour.invariants.map((invariant) => <li key={invariant}>{invariant}</li>)}</ol>
        </section>
        {page.uses.endpoints.length > 0 && <section className="tour-generated-facts"><div className="content-provenance">Generated fact</div><h2>Closed runtime outcomes</h2><div>{runtimeOutcomes.map((outcome) => <code key={outcome}>{outcome}</code>)}</div></section>}
        <section className="tour-failures">
          <div className="content-provenance">Editorial explanation</div>
          <h2>Failure branches</h2>
          <div className="failure-table"><div className="failure-header"><span>Trigger</span><span>Result</span><span>Safe response</span></div>{tour.failures.map((failure) => <div key={failure.trigger}><strong>{failure.trigger}</strong><span>{failure.result}</span><p>{failure.response}</p></div>)}</div>
        </section>
        <section className="tour-use-grid"><div><span>Use this when</span><p>{tour.useWhen}</p></div><div><span>Do not use this when</span><p>{tour.avoidWhen}</p></div></section>
        <section className="tour-related"><h2>Continue from here</h2><div>{tour.related.map((id) => { const related = pageById(id); return <Link href={related.path} key={id}><strong>{related.title}</strong><span>{related.description}</span><b aria-hidden="true">→</b></Link>; })}</div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
