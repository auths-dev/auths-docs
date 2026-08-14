import { parsePageModel, type PageModel } from "../../schemas/docs-contract";

const rawPages = [
  { id: "auths.page.home/1", path: "/", kind: "landing", title: "Auths documentation", description: "Precise, portable authority for people and agents.", operations: [], scenarios: [] },
  { id: "auths.page.start.rest-effect/1", path: "/guides/protect-rest-effect", kind: "guide", title: "Protect a REST effect", description: "Authorize one exact application effect.", operations: ["auths.operation.create/1", "auths.operation.execute/1"], scenarios: ["auths.scenario.rest-effect/1"] },
  { id: "auths.page.reference.sdk/1", path: "/sdk", kind: "sdk-reference", title: "SDK reference", description: "The five Auths verbs across Rust, TypeScript, and Python.", operations: ["auths.operation.create/1", "auths.operation.delegate/1", "auths.operation.execute/1", "auths.operation.resume/1", "auths.operation.verify/1"], scenarios: [] },
] as const;

export const pages: readonly PageModel[] = Object.freeze(rawPages.map(parsePageModel));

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
