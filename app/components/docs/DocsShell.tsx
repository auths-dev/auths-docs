import Link from "next/link";
import { mdxComponents } from "../../../mdx-components";
import { adjacentDocsPages, docsSection, type DocsPage } from "../../lib/docs-content";
import { PageActions } from "../PageActions";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { TopicNavigation, type TopicNavGroup } from "../TopicNavigation";

export function DocsShell({ page }: { page: DocsPage }) {
  const section = docsSection(page.sectionId);
  const groups: readonly TopicNavGroup[] = section.groups.map((group) => ({
    label: group.label,
    items: group.pages.map((item) => ({ id: item.id, href: item.path, label: item.frontmatter.title, depth: 0 })),
  }));
  const adjacent = adjacentDocsPages(page);
  const Content = page.Component;

  return (
    <div className="site-frame topic-shell-site docs-v2-site">
      <SiteHeader compact />
      <div className="topic-shell docs-v2-shell">
        <TopicNavigation activeId={page.id} groups={groups} title={section.title} />
        <main className="topic-shell-main docs-v2-main">
          <nav className="topic-breadcrumbs" aria-label="Breadcrumb">
            <Link href={section.path}>{section.title}</Link>
            {page.path !== section.path && <><b aria-hidden="true">/</b><span aria-current="page">{page.frontmatter.title}</span></>}
          </nav>
          <article className="mdx-content">
            <header className="docs-v2-page-header">
              <p className="kicker">{page.group}</p>
              <h1>{page.heading}</h1>
              <p>{page.frontmatter.description}</p>
              <PageActions source={`${page.path}.md`} />
            </header>
            <Content components={mdxComponents} />
          </article>
          <nav className="topic-sequence" aria-label="Previous and next pages">
            {adjacent.previous ? <Link href={adjacent.previous.path}><span>Previous</span><strong>← {adjacent.previous.frontmatter.title}</strong></Link> : <span />}
            {adjacent.next ? <Link href={adjacent.next.path}><span>Next</span><strong>{adjacent.next.frontmatter.title} →</strong></Link> : <span />}
          </nav>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
