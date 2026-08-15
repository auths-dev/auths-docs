import type { Metadata } from "next";
import Link from "next/link";
import { Recipe } from "./components/docs/ProductBlocks";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { homepage } from "./lib/site-registry";

export const metadata: Metadata = {
  title: { absolute: homepage.title },
  description: homepage.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="site-frame">
      <SiteHeader />
      <main>
        <section className="rebuild-hero shell">
          <div className="rebuild-status">{homepage.status.map((label) => <span key={label}>{label}</span>)}</div>
          <p className="kicker">{homepage.hero.kicker}</p>
          <h1>{homepage.hero.title}</h1>
          <p className="hero-lede">{homepage.hero.description}</p>
          <div className="hero-actions">
            {homepage.hero.actions.map((action) => <Link className={`button button-${action.kind}`} href={action.href} key={action.href}>{action.label}{action.kind === "primary" && <span aria-hidden="true"> →</span>}</Link>)}
          </div>
          <p className="release-caveat">{homepage.hero.caveat}</p>
        </section>

        <section className="truth-strip" aria-label="What does not authorize an effect">
          <div className="shell"><strong>{homepage.nonAuthorization.title}</strong>{homepage.nonAuthorization.items.map((item) => <span key={item}>{item}</span>)}</div>
        </section>

        <section className="outcome-paths shell">
          <header className="section-heading"><p className="kicker">{homepage.outcomes.kicker}</p><h2>{homepage.outcomes.title}</h2><p>{homepage.outcomes.description}</p></header>
          <div className="outcome-path-grid">{homepage.outcomes.items.map((path) => <Link href={path.href} key={path.label}><span>{path.label}</span><h3>{path.title}</h3><p>{path.description}</p><strong>Open path →</strong></Link>)}</div>
        </section>

        <section className="four-planes">
          <div className="shell">
            <header><p className="kicker kicker-light">{homepage.separation.kicker}</p><h2>{homepage.separation.title}</h2></header>
            <div className="plane-grid">
              {homepage.separation.planes.map((plane) => <article key={plane.number}><span>{plane.number}</span><h3>{plane.title}</h3><p>{plane.description}</p></article>)}
            </div>
            <p className="plane-rule">{homepage.separation.rule}</p>
          </div>
        </section>

        <section className="real-code shell">
          <header className="section-heading"><p className="kicker">{homepage.recipe.kicker}</p><h2>{homepage.recipe.title}</h2><p>{homepage.recipe.description}</p></header>
          <Recipe id={homepage.recipe.id} />
        </section>

        <section className="docs-depth shell">
          <header className="section-heading"><p className="kicker">{homepage.disclosure.kicker}</p><h2>{homepage.disclosure.title}</h2></header>
          <div className="docs-depth-grid">
            {homepage.disclosure.items.map((item) => <Link href={item.href} key={item.href}><span>{item.label}</span><strong>{item.description}</strong></Link>)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
