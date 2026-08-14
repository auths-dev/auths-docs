import type { PageModel } from "../../schemas/docs-contract.ts";
import { verifiedPageGraph } from "./content-graph.ts";

export const pages: readonly PageModel[] = Object.freeze(verifiedPageGraph.pages.map((page) => Object.freeze({
  id: page.id,
  path: page.path,
  kind: page.pageType,
  title: page.title,
  description: page.description,
  operations: page.uses.operations,
  scenarios: page.uses.scenarios,
})));

export function pageById(id: string): PageModel {
  const page = pages.find((candidate) => candidate.id === id);
  if (!page) throw new TypeError(`unknown page identity ${id}`);
  return page;
}

export function searchPages(query: string): readonly PageModel[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return pages;
  return pages.filter((page) => `${page.title}\n${page.description}`.toLocaleLowerCase().includes(normalized));
}
