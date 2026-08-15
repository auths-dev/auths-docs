import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { auditAccessibility } from "./site-audit/accessibility.mjs";
import { auditCodeExamples } from "./site-audit/code-examples.mjs";
import { auditContentDepth } from "./site-audit/content-depth.mjs";
import { printIssues, root } from "./site-audit/context.mjs";
import { auditDuplication } from "./site-audit/duplication.mjs";
import { auditEditorialLeakage } from "./site-audit/editorial-leakage.mjs";
import { auditLinksAndMetadata } from "./site-audit/links-and-metadata.mjs";
import { auditMachineSurfaces } from "./site-audit/machine-surfaces.mjs";
import { auditNavigation } from "./site-audit/navigation.mjs";
import { auditTables } from "./site-audit/tables.mjs";

const audits = [
  ["Navigation", auditNavigation],
  ["Content depth", auditContentDepth],
  ["Code examples", auditCodeExamples],
  ["Accessibility", auditAccessibility],
  ["Links and metadata", auditLinksAndMetadata],
  ["Duplication", auditDuplication],
  ["Editorial leakage", auditEditorialLeakage],
  ["Machine surfaces", auditMachineSurfaces],
  ["Table presentation", auditTables],
];

const results = [];
for (const [name, audit] of audits) {
  const issues = await audit();
  const counts = printIssues(`${name} audit`, issues);
  results.push({ name, counts, issues });
}

const totals = results.reduce((current, result) => ({
  error: current.error + result.counts.error,
  warning: current.warning + result.counts.warning,
  info: current.info + result.counts.info,
}), { error: 0, warning: 0, info: 0 });

await mkdir(path.join(root, "outputs"), { recursive: true });
await writeFile(path.join(root, "outputs", "docs-quality-audit.json"), `${JSON.stringify({ schema: "auths.docs.quality-audit/1", generatedAt: new Date().toISOString(), totals, audits: results }, null, 2)}\n`);
console.log(`\nDocumentation audit total: ${totals.error} errors, ${totals.warning} warnings, ${totals.info} notices`);
console.log("Detailed report: outputs/docs-quality-audit.json");
if (totals.error > 0) process.exitCode = 1;
