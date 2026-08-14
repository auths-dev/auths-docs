import { IntegrationChooser } from "../../components/IntegrationChooser";
import { PageActions } from "../../components/PageActions";
import { TopicShell } from "../../components/TopicShell";
import { ContentSection } from "../../components/content/ContentSection";
import { contentPageById } from "../../lib/content-graph";

export default function Page() {
  const page = contentPageById("auths.page.start.choose/1");
  const example = page.sections.find((section) => section.id === "example");
  return <TopicShell pageId={page.id}><main className="editorial-page chooser-page"><header className="editorial-hero"><p className="kicker">Get started</p><h1>{page.title}</h1><p>{page.description}</p><PageActions source={`${page.path}.md`} /></header><IntegrationChooser />{example && <div className="editorial-sections"><ContentSection section={example} /></div>}</main></TopicShell>;
}
