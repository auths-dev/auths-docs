import type { AuthoredPageSource } from "../../schemas/content.ts";
import { verifiedPageGraph } from "./content-graph.ts";
import { siteSections, siteTree } from "./site-tree.ts";

function resolve(ids: readonly string[]): readonly AuthoredPageSource[] {
  if (new Set(ids).size !== ids.length) throw new TypeError("navigation contains duplicate pages");
  return Object.freeze(ids.map((id) => {
    const page = verifiedPageGraph.pages.find((candidate) => candidate.id === id);
    if (!page) throw new TypeError(`navigation references unknown page ${id}`);
    return page;
  }));
}

const root = (section: (typeof siteSections)[number]) => {
  const item = siteTree.find((candidate) => candidate.section === section && candidate.parent === null);
  if (!item) throw new TypeError(`missing navigation root ${section}`);
  return item.id;
};

export const primaryNavigation = resolve(["get-started", "identity-trust", "authority", "agents", "operations", "developers"].map((section) => root(section as (typeof siteSections)[number])));
export const utilityNavigation = resolve([root("reference")]);
