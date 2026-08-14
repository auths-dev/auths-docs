export const languages = ["rust", "typescript", "python"] as const;
export type SdkLanguage = (typeof languages)[number];

export const pageKinds = [
  "landing",
  "guide",
  "sdk-reference",
  "runtime-api-reference",
  "architecture",
  "operations",
  "integration",
  "assurance",
] as const;
export type PageKind = (typeof pageKinds)[number];

export type PageModel = Readonly<{
  id: string;
  path: `/${string}`;
  kind: PageKind;
  title: string;
  description: string;
  operations: readonly string[];
  scenarios: readonly string[];
}>;

const identity = /^[a-z0-9.-]+\/[1-9][0-9]*$/;

export function parsePageModel(input: unknown): PageModel {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    throw new TypeError("page model must be an object");
  }
  const value = input as Record<string, unknown>;
  const keys = Object.keys(value).sort();
  const expected = ["description", "id", "kind", "operations", "path", "scenarios", "title"];
  if (keys.join("\0") !== expected.join("\0")) throw new TypeError("page model has unknown or missing fields");
  if (typeof value.id !== "string" || !identity.test(value.id)) throw new TypeError("page identity is invalid");
  if (typeof value.path !== "string" || !value.path.startsWith("/")) throw new TypeError("page path is invalid");
  if (!pageKinds.includes(value.kind as PageKind)) throw new TypeError("page kind is invalid");
  if (typeof value.title !== "string" || !value.title) throw new TypeError("page title is invalid");
  if (typeof value.description !== "string" || !value.description) throw new TypeError("page description is invalid");
  if (!Array.isArray(value.operations) || !value.operations.every((item) => typeof item === "string" && identity.test(item))) {
    throw new TypeError("page operations are invalid");
  }
  if (!Array.isArray(value.scenarios) || !value.scenarios.every((item) => typeof item === "string" && identity.test(item))) {
    throw new TypeError("page scenarios are invalid");
  }
  return Object.freeze({
    id: value.id,
    path: value.path as `/${string}`,
    kind: value.kind as PageKind,
    title: value.title,
    description: value.description,
    operations: Object.freeze([...value.operations]),
    scenarios: Object.freeze([...value.scenarios]),
  });
}
