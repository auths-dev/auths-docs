import rawNavigation from "../../content/navigation.json" with { type: "json" };
import type { AuthoredPageSource } from "../../schemas/content.ts";
import { verifiedPageGraph } from "./content-graph.ts";

function resolve(ids: readonly string[]): readonly AuthoredPageSource[] {
  if (new Set(ids).size !== ids.length) throw new TypeError("navigation contains duplicate pages");
  return Object.freeze(ids.map((id) => {
    const page = verifiedPageGraph.pages.find((candidate) => candidate.id === id);
    if (!page) throw new TypeError(`navigation references unknown page ${id}`);
    return page;
  }));
}

export const primaryNavigation = resolve(rawNavigation.primary);
export const utilityNavigation = resolve(rawNavigation.utilities);
