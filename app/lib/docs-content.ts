import type { ComponentType } from "react";
import type { MDXProps } from "mdx/types";
import { homepage, siteRegistry } from "./site-registry";

export type DocsFrontmatter = Readonly<{
  title: string;
  description: string;
  status: "prelaunch";
}>;

type DocsModule = Readonly<{
  default: ComponentType<MDXProps>;
  frontmatter: DocsFrontmatter;
  heading: string;
}>;

export type DocsPage = Readonly<{
  id: string;
  path: string;
  source: string;
  sectionId: string;
  sectionTitle: string;
  group: string;
  heading: string;
  frontmatter: DocsFrontmatter;
  Component: ComponentType<MDXProps>;
}>;

export type DocsSection = Readonly<{
  id: string;
  title: string;
  path: string;
  navigation: "primary" | "utility";
  groups: readonly Readonly<{
    label: string;
    pages: readonly DocsPage[];
  }>[];
}>;

const modules = import.meta.glob("../../content-v2/**/*.mdx", { eager: true }) as Record<string, DocsModule>;
const moduleBySource = new Map(Object.entries(modules).map(([key, value]) => [key.replace("../../content-v2/", ""), value]));
const claimedSources = new Set<string>();
const claimedPaths = new Set<string>([siteRegistry.home.path]);

export const docsSections: readonly DocsSection[] = Object.freeze(siteRegistry.sections.map((section) => {
  if (!section.path.startsWith("/")) throw new TypeError(`documentation section path must be absolute: ${section.path}`);
  const groups = section.groups.map((group) => Object.freeze({
    label: group.label,
    pages: Object.freeze(group.pages.map((entry) => {
      if (claimedSources.has(entry.source)) throw new TypeError(`documentation source appears more than once: ${entry.source}`);
      if (claimedPaths.has(entry.path)) throw new TypeError(`documentation path appears more than once: ${entry.path}`);
      const source = moduleBySource.get(entry.source);
      if (!source) throw new TypeError(`documentation source is not importable: ${entry.source}`);
      if (!source.heading || !source.frontmatter.title || !source.frontmatter.description || source.frontmatter.status !== "prelaunch") {
        throw new TypeError(`documentation source has incomplete frontmatter: ${entry.source}`);
      }
      claimedSources.add(entry.source);
      claimedPaths.add(entry.path);
      return Object.freeze({
        id: entry.path.slice(1).replaceAll("/", ":") || "home",
        path: entry.path,
        source: entry.source,
        sectionId: section.id,
        sectionTitle: section.title,
        group: group.label,
        heading: source.heading,
        frontmatter: source.frontmatter,
        Component: source.default,
      });
    })),
  }));
  return Object.freeze({ id: section.id, title: section.title, path: section.path, navigation: section.navigation, groups: Object.freeze(groups) });
}));

const unclaimed = [...moduleBySource.keys()].filter((source) => !claimedSources.has(source));
if (unclaimed.length > 0) throw new TypeError(`documentation sources are missing from navigation.json: ${unclaimed.join(", ")}`);

export const docsPages: readonly DocsPage[] = Object.freeze(docsSections.flatMap((section) => section.groups.flatMap((group) => group.pages)));
const pagesByPath = new Map(docsPages.map((page) => [page.path, page]));

export function docsPage(path: string): DocsPage | null {
  return pagesByPath.get(path) ?? null;
}

export function docsSection(id: string): DocsSection {
  const section = docsSections.find((candidate) => candidate.id === id);
  if (!section) throw new TypeError(`unknown documentation section: ${id}`);
  return section;
}

export function adjacentDocsPages(page: DocsPage): Readonly<{ previous: DocsPage | null; next: DocsPage | null }> {
  const sequence = docsSection(page.sectionId).groups.flatMap((group) => group.pages);
  const index = sequence.findIndex((candidate) => candidate.path === page.path);
  return Object.freeze({ previous: index > 0 ? sequence[index - 1] : null, next: index >= 0 && index < sequence.length - 1 ? sequence[index + 1] : null });
}

export type DocsSearchResult = Readonly<{ id: string; path: string; title: string; description: string }>;

const searchEntries: readonly DocsSearchResult[] = Object.freeze([
  Object.freeze({ id: "home", path: siteRegistry.home.path, title: homepage.title, description: homepage.description }),
  ...docsPages.map((page) => Object.freeze({ id: page.id, path: page.path, title: page.frontmatter.title, description: page.frontmatter.description })),
]);

export function searchDocs(query: string): readonly DocsSearchResult[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return searchEntries.slice(0, 10);
  return searchEntries.filter((page) => `${page.title} ${page.description}`.toLowerCase().includes(needle)).slice(0, 12);
}
