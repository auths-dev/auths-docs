import { siteRegistry } from "./site-registry";

export type NavigationLink = Readonly<{ id: string; path: string; title: string }>;

function linksFor(placement: "primary" | "utility"): readonly NavigationLink[] {
  return Object.freeze(siteRegistry.sections
    .filter((section) => section.navigation === placement)
    .map(({ id, path, title }) => Object.freeze({ id, path, title })));
}

export const primaryNavigation = linksFor("primary");
export const utilityNavigation = linksFor("utility");
