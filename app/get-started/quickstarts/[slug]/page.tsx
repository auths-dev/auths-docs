import { QuickstartPage } from "../../../components/QuickstartPage";
import { quickstartBySlug, quickstarts } from "../../../lib/quickstarts";

export function generateStaticParams() {
  return quickstarts.map((quickstart) => ({ slug: quickstart.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <QuickstartPage quickstart={quickstartBySlug(slug)} />;
}

