import { IntegrationChooser } from "../../components/IntegrationChooser";
import { PageActions } from "../../components/PageActions";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { contentPageById } from "../../lib/content-graph";

export default function Page() {
  const page = contentPageById("auths.page.start.choose/1");
  return <div className="site-frame editorial-site"><SiteHeader compact /><main className="editorial-page chooser-page"><header className="editorial-hero"><p className="kicker">Get started</p><h1>{page.title}</h1><p>{page.description}</p><PageActions source={`${page.path}.md`} /></header><IntegrationChooser /></main><SiteFooter /></div>;
}
