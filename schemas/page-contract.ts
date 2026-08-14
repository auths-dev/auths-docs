import type { AuthoredPageSource } from "./content.ts";

const requiredSections = {
  landing: ["overview"],
  concept: ["model", "invariants", "failures", "next"],
  guide: ["outcome", "prerequisites", "steps", "success", "failure", "next"],
  quickstart: ["outcome"],
  integration: ["ownership", "data-flow", "secrets", "state", "failures", "example", "limitations"],
  reference: [],
  runbook: ["owner", "preconditions", "commands", "observations", "stop", "recovery", "reconciliation", "retention", "escalation"],
} as const;

export function assertPageContract(page: AuthoredPageSource): void {
  if (page.status !== "stable") return;
  const sections = new Set(page.sections.map((section) => section.id));
  for (const required of requiredSections[page.pageType]) {
    if (!sections.has(required)) throw new TypeError(`${page.id} is missing required ${page.pageType} section ${required}`);
  }
  if (page.pageType === "reference" && !page.sections.some((section) => section.provenance === "generated-fact")) {
    throw new TypeError(`${page.id} reference contains no generated facts`);
  }
  if (["guide", "quickstart", "integration", "runbook"].includes(page.pageType) && !page.sections.some((section) => section.provenance === "tested-scenario")) {
    throw new TypeError(`${page.id} ${page.pageType} contains no qualified scenario`);
  }
}

