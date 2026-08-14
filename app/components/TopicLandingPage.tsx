import Link from "next/link";
import { pageById } from "../lib/page-graph";
import { topicLandingByPage } from "../lib/topic-landings";
import { PageActions } from "./PageActions";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function TopicLandingPage({ pageId }: { pageId: string }) {
  const page = pageById(pageId);
  const landing = topicLandingByPage(pageId);
  const recommended = pageById(landing.recommendation.target);
  return (
    <div className="site-frame topic-site">
      <SiteHeader compact />
      <main className="topic-landing shell">
        <header className="topic-hero">
          <p className="kicker">{landing.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <PageActions source={`${page.path}.md`} />
        </header>
        <Link className="topic-recommendation" href={recommended.path}>
          <span>Recommended path</span>
          <div><h2>{landing.recommendation.label}</h2><p>{landing.recommendation.description}</p></div>
          <strong aria-hidden="true">→</strong>
        </Link>
        <div className="topic-groups">
          {landing.groups.map((group) => (
            <section key={group.title}>
              <h2>{group.title}</h2>
              <div className="topic-card-grid">
                {group.cards.map((card) => {
                  const target = pageById(card.target);
                  return <Link className="topic-card" href={target.path} key={`${group.title}:${card.target}`}><h3>{card.title}</h3><p>{card.description}</p><span>Open guide <b aria-hidden="true">→</b></span></Link>;
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
