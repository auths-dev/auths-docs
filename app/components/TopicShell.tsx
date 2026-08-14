import Link from "next/link";
import type { ReactNode } from "react";
import { verifiedPageGraph } from "../lib/content-graph";
import { ancestors, siteNodeById, siteTree } from "../lib/site-tree";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { TopicNavigation, type TopicNavGroup } from "./TopicNavigation";

function depth(id: string, sectionRoot: string): number {
  return Math.max(0, ancestors(id).filter((item) => item.id !== sectionRoot).length);
}

export function TopicShell({ children, pageId }: { children: ReactNode; pageId: string }) {
  const current = siteNodeById(pageId);
  const published = new Set(verifiedPageGraph.pages.map((page) => page.id));
  const sectionNodes = siteTree.filter((page) => page.section === current.section && published.has(page.id));
  const sectionRoot = sectionNodes.find((page) => page.parent === null) ?? current;
  const labels = [...new Set(sectionNodes.filter((page) => page.id !== sectionRoot.id).map((page) => page.navGroup))];
  const groups: readonly TopicNavGroup[] = labels.map((label) => ({
    label,
    items: sectionNodes
      .filter((page) => page.id !== sectionRoot.id && page.navGroup === label)
      .sort((left, right) => left.path.localeCompare(right.path))
      .map((page) => ({ id: page.id, href: page.path, label: page.title, depth: depth(page.id, sectionRoot.id) })),
  }));
  const sequence = sectionNodes.filter((page) => page.id !== sectionRoot.id).sort((left, right) => left.path.localeCompare(right.path));
  const index = sequence.findIndex((page) => page.id === current.id);
  const previous = index > 0 ? sequence[index - 1] : null;
  const next = index >= 0 && index < sequence.length - 1 ? sequence[index + 1] : null;
  const crumbs = [...ancestors(current.id), current].filter((page) => published.has(page.id));

  return <div className="site-frame topic-shell-site">
    <SiteHeader compact />
    <div className="topic-shell">
      <TopicNavigation activeId={current.id} groups={groups} title={sectionRoot.title} />
      <main className="topic-shell-main">
        <nav className="topic-breadcrumbs" aria-label="Breadcrumb">
          {crumbs.map((crumb, crumbIndex) => <span key={crumb.id}>{crumbIndex > 0 && <b aria-hidden="true">/</b>}<Link aria-current={crumb.id === current.id ? "page" : undefined} href={crumb.path}>{crumb.title}</Link></span>)}
        </nav>
        {children}
        {current.id !== sectionRoot.id && <nav className="topic-sequence" aria-label="Previous and next pages">
          {previous ? <Link href={previous.path}><span>Previous</span><strong>← {previous.title}</strong></Link> : <span />}
          {next ? <Link href={next.path}><span>Next</span><strong>{next.title} →</strong></Link> : <span />}
        </nav>}
      </main>
    </div>
    <SiteFooter />
  </div>;
}

