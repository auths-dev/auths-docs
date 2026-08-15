import { readFile } from "node:fs/promises";
import path from "node:path";
import { issue, isDirectInvocation, loadContext, mainHtml, printIssues, root, visibleText } from "./context.mjs";

const leakPatterns = [
  ["source-inventory", /\bsource and verification\b/i, "exposes an internal source-verification inventory"],
  ["detail-page-criteria", /\bwhat every (?:detail )?page must answer\b/i, "exposes authoring criteria intended for editors"],
  ["gallery-criteria", /\b(?:omit it from the public gallery|each card must show|gallery component must never expose)\b/i, "exposes gallery implementation or admission criteria"],
  ["generated-content-instruction", /\b(?:rendered|generated) (?:recipe|panel|portions?|inventory|reference|table) (?:must|should)\b/i, "exposes a generated-content implementation instruction"],
  ["projection-instruction", /\b(?:reference|table|inventory) below (?:must|should) be (?:generated|rendered|projected)\b/i, "exposes a projection implementation instruction"],
  ["docs-pipeline-instruction", /\b(?:the )?(?:docs?|documentation)(?: repository)? (?:must|should|must not|should not|does not own|renders?|generates?|rebuilds?)\b/i, "exposes a documentation-pipeline instruction"],
  ["page-ownership-note", /\b(?:this page owns|hand-maintained in this page|run commands must be generated)\b/i, "exposes an internal page-ownership or generation note"],
];

function excerpt(text, match) {
  const start = Math.max(0, match.index - 80);
  const end = Math.min(text.length, match.index + match[0].length + 80);
  return text.slice(start, end).trim();
}

export async function auditEditorialLeakage() {
  const { graph, rendered } = await loadContext();
  const issues = [];
  for (const { page, html } of rendered.values()) {
    const text = visibleText(mainHtml(html), { excludeCode: true });
    for (const [check, pattern, message] of leakPatterns) {
      const match = pattern.exec(text);
      if (match) issues.push(issue(check, "error", page, message, { excerpt: excerpt(text, match) }));
    }
  }

  const machineFiles = [
    ...graph.pages.map((page) => page.path === "/" ? "index.md" : `${page.path.slice(1)}.md`),
    "llms.txt",
    "llms-full.txt",
    "search-index.json",
  ];
  for (const file of machineFiles) {
    const target = `/${file}`;
    const text = await readFile(path.join(root, "public", file), "utf8");
    const comment = /\{\/\*|\*\/\}/.exec(text);
    if (comment) issues.push(issue("editorial-comment-projection", "error", target, "projects an MDX editorial comment into a machine-readable surface", { excerpt: excerpt(text, comment) }));
    for (const [check, pattern, message] of leakPatterns) {
      const match = pattern.exec(text);
      if (match) issues.push(issue(`${check}-projection`, "error", target, `${message} in a machine-readable surface`, { excerpt: excerpt(text, match) }));
    }
  }
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditEditorialLeakage();
  const counts = printIssues("Editorial-leakage audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
