import { countWords, issue, isDirectInvocation, loadContext, mainHtml, matches, printIssues, visibleText } from "./context.mjs";

const minimumWords = {
  landing: 70,
  concept: 150,
  guide: 180,
  quickstart: 220,
  integration: 180,
  reference: 100,
  runbook: 280,
};

const minimumSections = {
  landing: 1,
  concept: 3,
  guide: 5,
  quickstart: 5,
  integration: 5,
  reference: 2,
  runbook: 10,
};

export async function auditContentDepth() {
  const { rendered } = await loadContext();
  const issues = [];
  for (const { page, html } of rendered.values()) {
    const main = mainHtml(html);
    const wordCount = countWords(visibleText(main, { excludeCode: true }));
    const sectionCount = matches(main, /<h2\b/gi).length;
    const h1Count = matches(main, /<h1\b/gi).length;
    const h2Count = matches(main, /<h2\b/gi).length;
    const paragraphs = matches(main, /<p\b[^>]*>([\s\S]*?)<\/p>/gi).map((match) => countWords(visibleText(match[1], { excludeCode: true })));
    const shortParagraphs = paragraphs.filter((count) => count > 0 && count < 8).length;

    if (wordCount < minimumWords[page.pageType]) {
      issues.push(issue("low-word-count", "warning", page, `${wordCount} prose words; expected at least ${minimumWords[page.pageType]} for ${page.pageType}`, { wordCount }));
    }
    if (sectionCount < minimumSections[page.pageType]) {
      issues.push(issue("shallow-page", "warning", page, `${sectionCount} visible sections; expected at least ${minimumSections[page.pageType]} for ${page.pageType}`, { sectionCount }));
    }
    if (h1Count !== 1) issues.push(issue("primary-heading", "error", page, `renders ${h1Count} h1 headings instead of one`));
    if (page.pageType !== "landing" && h2Count === 0) issues.push(issue("section-headings", "error", page, "has no h2 section headings"));
    if (countWords(page.description) < 8) issues.push(issue("weak-description", "warning", page, "page description is too short to explain its reader outcome"));
    if (paragraphs.length > 0 && shortParagraphs / paragraphs.length > 0.4) {
      issues.push(issue("fragmented-prose", "warning", page, `${shortParagraphs} of ${paragraphs.length} paragraphs contain fewer than eight words`));
    }
    if (/\b(?:TODO|TBD|lorem ipsum|coming soon|placeholder)\b/i.test(visibleText(main))) {
      issues.push(issue("placeholder-copy", "error", page, "contains placeholder or unfinished copy"));
    }
  }
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditContentDepth();
  const counts = printIssues("Content-depth audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
