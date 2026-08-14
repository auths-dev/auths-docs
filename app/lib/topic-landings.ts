import rawLandings from "../../content/topic-landings.json" with { type: "json" };
import { parseTopicLanding, type TopicLanding } from "../../schemas/topic-landing.ts";
import { verifiedPageGraph } from "./content-graph.ts";

const pageIds = new Set(verifiedPageGraph.pages.map((page) => page.id));
export const topicLandings: readonly TopicLanding[] = Object.freeze(rawLandings.map(parseTopicLanding));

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
