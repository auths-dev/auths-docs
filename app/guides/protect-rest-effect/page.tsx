import type { Metadata } from "next";
import Link from "next/link";
import { CodeGroup } from "../../components/CodeGroup";
import { GuideCallout, GuideStep, ProofSummary } from "../../components/GuideBlocks";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import GuideContent from "./protect-rest-effect.mdx";

export const metadata: Metadata = {
  title: "Protect one REST effect",
  description: "Create exact authority for one REST action and prove the outcome in Rust, TypeScript, or Python.",
};

export default function ProtectRestEffectPage() {
  return (
    <div className="site-frame guide-site">
      <SiteHeader compact />
      <div className="docs-layout shell-wide">
        <aside className="docs-sidebar" aria-label="Guide navigation">
          <p>START</p>
          <Link className="active" href="/guides/protect-rest-effect">Protect a REST effect</Link>
          <span>Delegate to an agent</span>
          <span>Verify a receipt</span>
          <p>CONCEPTS</p>
          <span>Exact effects</span>
          <span>Identity vs authority</span>
          <span>Outcomes</span>
          <p>REFERENCE</p>
          <span>Rust SDK</span>
          <span>TypeScript SDK</span>
          <span>Python SDK</span>
        </aside>

        <main className="guide-main">
          <div className="breadcrumbs">
            <Link href="/">Docs</Link><span>/</span><span>Start</span><span>/</span><strong>REST effect</strong>
          </div>
          <GuideContent
            components={{
              CodeGroup,
              GuideCallout,
              GuideStep,
              ProofSummary,
            }}
          />
          <div className="guide-next">
            <span>NEXT GUIDE</span>
            <strong>Delegate narrower authority to an agent</strong>
            <span aria-hidden="true">→</span>
          </div>
        </main>

        <aside className="page-outline" aria-label="On this page">
          <p>ON THIS PAGE</p>
          <a href="#install">Install</a>
          <a href="#describe">Describe the effect</a>
          <a href="#execute">Execute once</a>
          <a href="#prove">What Auths proved</a>
          <a href="#failure-paths">Failure paths</a>
          <div className="outline-rule" />
          <button type="button">Copy page <span>⌘⇧C</span></button>
          <button type="button">View as Markdown <span>↗</span></button>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}
