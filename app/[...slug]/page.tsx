import { EditorialGuidePage } from "../components/EditorialGuidePage";
import { TopicLandingPage } from "../components/TopicLandingPage";
import { QuickstartPage } from "../components/QuickstartPage";
import { TopicShell } from "../components/TopicShell";
import { contentPageByPath, verifiedPageGraph } from "../lib/content-graph";
import { quickstartByScenario } from "../lib/quickstarts";
import { hasTopicLanding } from "../lib/topic-landings";

export function generateStaticParams() {
  return verifiedPageGraph.pages
    .filter((page) => page.owner === "editorial")
    .map((page) => ({ slug: page.path.slice(1).split("/") }));
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = contentPageByPath(`/${slug.join("/")}`);
  if (page.pageType === "landing" && hasTopicLanding(page.id)) return <TopicLandingPage pageId={page.id} />;
  if (page.pageType === "quickstart") {
    const scenario = page.uses.scenarios[0];
    const quickstart = scenario ? quickstartByScenario(scenario) : null;
    if (!quickstart) throw new TypeError(`${page.id} has no qualified quickstart`);
    return <TopicShell pageId={page.id}><QuickstartPage quickstart={quickstart} /></TopicShell>;
  }
  return <EditorialGuidePage pageId={page.id} eyebrow={page.depth === "operate" ? "Operations" : page.depth === "inspect" ? "Reference" : "Guide"} />;
}
