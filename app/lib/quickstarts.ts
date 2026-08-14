import { quickstartDefinitions, quickstartSources, type QuickstartDefinition } from "../../examples/quickstarts.ts";
import { contractScenarioIds } from "./content-graph.ts";

for (const definition of quickstartDefinitions) {
  if (!contractScenarioIds.has(definition.id)) throw new TypeError(`quickstart scenario is absent from the product contract: ${definition.id}`);
  if (quickstartDefinitions.filter((candidate) => candidate.slug === definition.slug).length !== 1) throw new TypeError(`duplicate quickstart slug: ${definition.slug}`);
}

export type Quickstart = QuickstartDefinition & Readonly<{ sources: ReturnType<typeof quickstartSources> }>;
export const quickstarts: readonly Quickstart[] = Object.freeze(quickstartDefinitions.map((definition) => Object.freeze({ ...definition, sources: quickstartSources(definition) })));

export function quickstartBySlug(slug: string): Quickstart {
  const quickstart = quickstarts.find((candidate) => candidate.slug === slug);
  if (!quickstart) throw new TypeError(`unknown quickstart ${slug}`);
  return quickstart;
}

export function quickstartByScenario(id: string): Quickstart | null {
  return quickstarts.find((candidate) => candidate.id === id) ?? null;
}
