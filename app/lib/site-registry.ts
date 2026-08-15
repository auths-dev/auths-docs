import homeSource from "../../content-v2/home.json" with { type: "json" };
import navigationSource from "../../content-v2/navigation.json" with { type: "json" };

if (navigationSource.home.path !== "/" || navigationSource.home.source !== "home.json") {
  throw new TypeError("the canonical documentation registry must own the homepage");
}
if (homeSource.schema !== "auths.docs.home/1") {
  throw new TypeError("unsupported Auths documentation homepage schema");
}
function navigationPlacement(value: string, sectionId: string): "primary" | "utility" {
  if (value === "primary" || value === "utility") return value;
  throw new TypeError(`unsupported navigation placement for ${sectionId}`);
}

export const siteRegistry = Object.freeze({
  ...navigationSource,
  sections: Object.freeze(navigationSource.sections.map((section) => Object.freeze({
    ...section,
    navigation: navigationPlacement(section.navigation, section.id),
  }))),
});
export const homepage = Object.freeze(homeSource);
