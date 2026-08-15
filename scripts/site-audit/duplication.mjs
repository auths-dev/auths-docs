import { countWords, issue, isDirectInvocation, loadContext, mainHtml, matches, printIssues, visibleText, words } from "./context.mjs";

function normalized(value) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
}

function tokens(value) {
  return new Set(words(value.toLowerCase()).filter((word) => word.length > 3));
}

function withoutSharedProductMessages(html) {
  return html.replace(/<(aside|section)\b[^>]*class="[^"]*\b(?:product-recipe|product-warning|projection-pending)\b[^"]*"[^>]*>[\s\S]*?<\/\1>/gi, " ");
}

function jaccard(left, right) {
  const intersection = [...left].filter((value) => right.has(value)).length;
  return intersection / new Set([...left, ...right]).size;
}

export async function auditDuplication() {
  const { rendered } = await loadContext();
  const issues = [];
  const paragraphs = new Map();
  const pageTokens = [];

  for (const { page, html } of rendered.values()) {
    const main = withoutSharedProductMessages(mainHtml(html));
    const pageParagraphs = matches(main, /<p\b[^>]*>([\s\S]*?)<\/p>/gi).map((match) => visibleText(match[1], { excludeCode: true }));
    const prose = pageParagraphs.join(" ");
    if (countWords(prose) >= 100) pageTokens.push({ page, tokens: tokens(prose) });
    for (const paragraph of pageParagraphs) {
      const text = normalized(paragraph);
      if (countWords(text) < 12) continue;
      const occurrences = paragraphs.get(text) ?? new Set();
      occurrences.add(page.path);
      paragraphs.set(text, occurrences);
    }
    if (/\b(?:this guide|this page) (?:shows|explains|covers)\b/i.test(prose)) issues.push(issue("generic-opening", "warning", page, "uses a generic self-referential explanation"));
  }

  for (const [text, routes] of paragraphs) {
    if (routes.size < 3) continue;
    for (const route of routes) issues.push(issue("repeated-paragraph", "warning", route, `repeats the same ${countWords(text)}-word paragraph across ${routes.size} pages`, { excerpt: text.slice(0, 140) }));
  }

  for (let left = 0; left < pageTokens.length; left += 1) {
    for (let right = left + 1; right < pageTokens.length; right += 1) {
      const score = jaccard(pageTokens[left].tokens, pageTokens[right].tokens);
      if (score < 0.82) continue;
      issues.push(issue("near-duplicate-page", "warning", pageTokens[left].page, `${Math.round(score * 100)}% vocabulary overlap with ${pageTokens[right].page.path}`));
      issues.push(issue("near-duplicate-page", "warning", pageTokens[right].page, `${Math.round(score * 100)}% vocabulary overlap with ${pageTokens[left].page.path}`));
    }
  }
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditDuplication();
  const counts = printIssues("Duplication audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
