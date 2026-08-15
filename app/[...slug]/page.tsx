import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsShell } from "../components/docs/DocsShell";
import { docsPage, docsPages } from "../lib/docs-content";

export function generateStaticParams() {
  return docsPages.map((page) => ({ slug: page.path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = docsPage(`/${slug.join("/")}`);
  if (!page) return {};
  return { title: page.frontmatter.title, description: page.frontmatter.description, alternates: { canonical: page.path } };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = docsPage(`/${slug.join("/")}`);
  if (!page) notFound();
  return <DocsShell page={page} />;
}
