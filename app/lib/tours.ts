import rawTours from "../../content/tours.json" with { type: "json" };
import { parseTour, type Tour } from "../../schemas/tour.ts";
import { verifiedPageGraph } from "./content-graph.ts";

const pageIds = new Set(verifiedPageGraph.pages.map((page) => page.id));
export const tours: readonly Tour[] = Object.freeze(rawTours.map(parseTour));
for (const tour of tours) {
  if (!pageIds.has(tour.page)) throw new TypeError(`unknown tour page ${tour.page}`);
  for (const related of tour.related) if (!pageIds.has(related)) throw new TypeError(`${tour.page} references unknown related page ${related}`);
}

export function tourByPage(page: string): Tour {
  const tour = tours.find((candidate) => candidate.page === page);
  if (!tour) throw new TypeError(`unknown tour ${page}`);
  return tour;
}
