import type { TopicLanding } from "../../schemas/topic-landing.ts";
import { verifiedPageGraph } from "./content-graph.ts";
import { siteNodeById } from "./site-tree.ts";

const pageIds = new Set(verifiedPageGraph.pages.map((page) => page.id));
const relatedByPage: Readonly<Record<string, readonly string[]>> = {
  "auths.page.identity-trust/1": ["auths.page.authority/1"],
  "auths.page.authority/1": ["auths.page.operations.runtime/1"],
  "auths.page.agents/1": ["auths.page.identity-trust/1", "auths.page.operations.runtime/1"],
  "auths.page.operations.runtime/1": ["auths.page.assurance.evidence/1"],
  "auths.page.developers/1": ["auths.page.reference/1"],
  "auths.page.reference/1": ["auths.page.assurance.evidence/1"],
  "auths.page.assurance.evidence/1": ["auths.page.operations.runtime/1"],
};
const landingPages = verifiedPageGraph.pages.filter((page) => page.pageType === "landing"
  && page.section !== "home"
  && verifiedPageGraph.pages.some((candidate) => candidate.parent === page.id));

export const topicLandings: readonly TopicLanding[] = Object.freeze(landingPages.map((page) => {
  const descendants = verifiedPageGraph.pages.filter((candidate) => candidate.parent === page.id);
  const groups = [...new Set(descendants.map((candidate) => candidate.navGroup))].map((title) => ({
    title,
    cards: descendants.filter((candidate) => candidate.navGroup === title).map((candidate) => ({
      target: candidate.id,
      title: candidate.title,
      description: candidate.description,
    })),
  }));
  const related = (relatedByPage[page.id] ?? []).map((id) => verifiedPageGraph.pages.find((candidate) => candidate.id === id))
    .filter((candidate) => candidate !== undefined)
    .map((candidate) => ({ target: candidate.id, title: candidate.title, description: candidate.description }));
  if (related.length > 0) groups.push({ title: "Related topics", cards: related });
  const recommendation = descendants[0];
  return Object.freeze({
    page: page.id,
    eyebrow: siteNodeById(page.id).section === "get-started" ? "Get started" : page.title,
    recommendation: Object.freeze({
      target: recommendation.id,
      label: recommendation.title,
      description: recommendation.description,
    }),
    groups: Object.freeze(groups.map((group) => Object.freeze({ ...group, cards: Object.freeze(group.cards.map((card) => Object.freeze(card))) }))),
  });
}));

for (const landing of topicLandings) {
  if (!pageIds.has(landing.page)) throw new TypeError(`unknown topic landing page ${landing.page}`);
  for (const target of [landing.recommendation.target, ...landing.groups.flatMap((group) => group.cards.map((card) => card.target))]) {
    if (!pageIds.has(target)) throw new TypeError(`${landing.page} references unknown landing target ${target}`);
  }
}

export function topicLandingByPage(page: string): TopicLanding {
  const landing = topicLandings.find((candidate) => candidate.page === page);
  if (!landing) throw new TypeError(`unknown topic landing ${page}`);
  return landing;
}

export function hasTopicLanding(page: string): boolean {
  return topicLandings.some((candidate) => candidate.page === page);
}
