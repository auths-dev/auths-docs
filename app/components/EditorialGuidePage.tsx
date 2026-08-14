import { contentPageById } from "../lib/content-graph";
import { ContentSection } from "./content/ContentSection";
import { PageActions } from "./PageActions";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function EditorialGuidePage({ pageId, eyebrow = "Get started" }: { pageId: string; eyebrow?: string }) {
  const page = contentPageById(pageId);
  return (
    <div className="site-frame editorial-site">
      <SiteHeader compact />
      <main className="editorial-page">
        <header className="editorial-hero">
          <p className="kicker">{eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <PageActions source={`${page.path}.md`} />
        </header>
        <div className="editorial-sections">
          {page.sections.map((section) => <ContentSection key={section.id} section={section} />)}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
