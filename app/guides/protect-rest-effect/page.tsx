import type { Metadata } from "next";
import Link from "next/link";
import { CodeGroup } from "../../components/CodeGroup";
import { DocsLayout } from "../../components/DocsLayout";
import { GuideCallout, GuideStep, ProofSummary } from "../../components/GuideBlocks";
import { PageActions } from "../../components/PageActions";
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
      <DocsLayout>
          <div className="breadcrumbs">
            <Link href="/">Docs</Link><span>/</span><span>Start</span><span>/</span><strong>REST effect</strong>
          </div>
          <GuideContent
            components={{
              CodeGroup,
              GuideCallout,
              GuideStep,
              PageActions,
              ProofSummary,
            }}
          />
          <div className="guide-next">
            <span>NEXT GUIDE</span>
            <strong>Delegate narrower authority to an agent</strong>
            <span aria-hidden="true">→</span>
          </div>
      </DocsLayout>
      <SiteFooter />
    </div>
  );
}
