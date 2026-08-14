import { QuickstartPage } from "../../../components/QuickstartPage";
import { TopicShell } from "../../../components/TopicShell";
import { quickstartBySlug, quickstarts } from "../../../lib/quickstarts";
import { contentPageByPath } from "../../../lib/content-graph";

export function generateStaticParams() {
  return quickstarts.map((quickstart) => ({ slug: quickstart.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quickstart = quickstartBySlug(slug);
  const page = contentPageByPath(`/get-started/quickstarts/${slug}`);
  return <TopicShell pageId={page.id}><QuickstartPage quickstart={quickstart} /></TopicShell>;
}
