import Link from "next/link";
import { pageById } from "../lib/page-graph";
import { topicLandingByPage } from "../lib/topic-landings";
import { siteNodeById } from "../lib/site-tree";
import { PageActions } from "./PageActions";
import { QuickstartComparison } from "./QuickstartComparison";
import { TopicShell } from "./TopicShell";

export function TopicLandingPage({ pageId }: { pageId: string }) {
  const page = pageById(pageId);
  const landing = topicLandingByPage(pageId);
  const recommended = pageById(landing.recommendation.target);
  const section = siteNodeById(pageId).section;
  const related = landing.groups.flatMap((group) => group.cards).filter((card) => siteNodeById(card.target).section !== section);
  return (
    <TopicShell pageId={page.id}>
      <div className="topic-landing shell">
        <header className="topic-hero">
          <p className="kicker">{landing.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <PageActions source={`${page.path}.md`} />
        </header>
        <Link className="topic-recommendation" href={recommended.path}>
          <span>{siteNodeById(recommended.id).section === section ? "Recommended path" : "Related topic"}</span>
          <div><h2>{landing.recommendation.label}</h2><p>{landing.recommendation.description}</p></div>
          <strong aria-hidden="true">→</strong>
        </Link>
        {page.id === "auths.page.get-started.quickstarts/1" && <QuickstartComparison />}
        <div className="topic-groups">
          {landing.groups.filter((group) => group.cards.some((card) => siteNodeById(card.target).section === section)).map((group) => (
            <section key={group.title}>
              <h2>{group.title}</h2>
              <div className="topic-card-grid">
                {group.cards.filter((card) => siteNodeById(card.target).section === section).map((card) => {
                  const target = pageById(card.target);
                  return <Link className="topic-card" href={target.path} key={`${group.title}:${card.target}`}><h3>{card.title}</h3><p>{card.description}</p><span>Open guide <b aria-hidden="true">→</b></span></Link>;
                })}
              </div>
            </section>
          ))}
          {related.length > 0 && <section className="related-topics"><h2>Related topics</h2><div className="topic-card-grid">{related.map((card) => { const target = pageById(card.target); return <Link className="topic-card" href={target.path} key={`related:${card.target}`}><h3>{card.title}</h3><p>{card.description}</p><span>Open related topic <b aria-hidden="true">→</b></span></Link>; })}</div></section>}
        </div>
      </div>
    </TopicShell>
  );
}
