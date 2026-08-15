import { attribute, issue, isDirectInvocation, loadContext, matches, printIssues, visibleText, withoutExecutableMarkup } from "./context.mjs";

export async function auditAccessibility() {
  const { rendered } = await loadContext();
  const issues = [];
  for (const { page, html } of rendered.values()) {
    const clean = withoutExecutableMarkup(html);
    if (!/<html lang="[^"]+"/.test(clean)) issues.push(issue("document-language", "error", page, "does not declare a document language"));
    if (!/<meta[^>]+name="viewport"/.test(clean)) issues.push(issue("viewport", "error", page, "does not declare a responsive viewport"));
    if (!/<main\b/.test(clean)) issues.push(issue("main-landmark", "error", page, "has no main landmark"));

    const ids = matches(clean, /\sid="([^"]+)"/g).map((match) => match[1]);
    const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    if (duplicates.length > 0) issues.push(issue("duplicate-dom-id", "error", page, `duplicates DOM ids: ${duplicates.join(", ")}`));

    for (const [tag] of matches(clean, /<img\b[^>]*>/gi)) {
      if (attribute(tag, "alt") === null) issues.push(issue("image-alt", "error", page, "contains an image without alt text"));
    }
    for (const [tag, body] of matches(clean, /(<button\b[^>]*>)([\s\S]*?)<\/button>/gi).map((match) => [match[1], match[2]])) {
      if (visibleText(body).length === 0 && attribute(tag, "aria-label") === null) issues.push(issue("button-name", "error", page, "contains an unnamed button"));
    }
    for (const [tag, body] of matches(clean, /(<a\b[^>]*>)([\s\S]*?)<\/a>/gi).map((match) => [match[1], match[2]])) {
      if (visibleText(body).length === 0 && attribute(tag, "aria-label") === null) issues.push(issue("link-name", "error", page, "contains an unnamed link"));
      if (attribute(tag, "target") === "_blank" && !/(?:^|\s)(?:noopener|noreferrer)(?:\s|$)/.test(attribute(tag, "rel") ?? "")) {
        issues.push(issue("external-window", "error", page, "opens a new window without noopener or noreferrer"));
      }
    }
    for (const [tag] of matches(clean, /<nav\b[^>]*>/gi)) {
      if (attribute(tag, "aria-label") === null && attribute(tag, "aria-labelledby") === null) issues.push(issue("navigation-name", "error", page, "contains an unnamed navigation landmark"));
    }

    const levels = matches(clean, /<h([1-6])\b/gi).map((match) => Number(match[1]));
    for (let index = 1; index < levels.length; index += 1) {
      if (levels[index] > levels[index - 1] + 1) {
        issues.push(issue("heading-order", "warning", page, `heading level jumps from h${levels[index - 1]} to h${levels[index]}`));
        break;
      }
    }
  }
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditAccessibility();
  const counts = printIssues("Accessibility audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
