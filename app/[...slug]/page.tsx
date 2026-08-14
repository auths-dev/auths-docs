import { EditorialGuidePage } from "../components/EditorialGuidePage";
import { TopicLandingPage } from "../components/TopicLandingPage";
import { contentPageByPath, verifiedPageGraph } from "../lib/content-graph";

export function generateStaticParams() {
  return verifiedPageGraph.pages
    .filter((page) => page.owner === "editorial")
    .map((page) => ({ slug: page.path.slice(1).split("/") }));
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = contentPageByPath(`/${slug.join("/")}`);
  if (page.pageType === "landing") return <TopicLandingPage pageId={page.id} />;
  return <EditorialGuidePage pageId={page.id} eyebrow={page.depth === "operate" ? "Operations" : page.depth === "inspect" ? "Reference" : "Guide"} />;
}
