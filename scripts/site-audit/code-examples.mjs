import { attribute, decodeHtml, issue, isDirectInvocation, loadContext, mainHtml, matches, printIssues, visibleText } from "./context.mjs";

const tutorialLineLimit = 20;

function renderedCodeLines(block) {
  const highlighted = matches(block, /<span\b[^>]*class=(?:"[^"]*\bcode-block-line\b[^"]*"|'[^']*\bcode-block-line\b[^']*')[^>]*>/gi).length;
  if (highlighted > 0) return highlighted;
  const text = decodeHtml(block.replace(/<[^>]+>/g, ""));
  return text.trimEnd() === "" ? 0 : text.trimEnd().split(/\r?\n/).length;
}

export async function auditCodeExamples() {
  const { rendered } = await loadContext();
  const issues = [];
  for (const { page, html } of rendered.values()) {
    const main = mainHtml(html);
    const blocks = matches(main, /<pre\b[^>]*>([\s\S]*?)<\/pre>/gi);
    if (page.requiresCode && blocks.length === 0) {
      issues.push(issue("missing-code", "error", page, "declares a product-owned recipe or example but renders no code block"));
    }
    if (!page.requiresCode && blocks.length === 0) {
      issues.push(issue("code-free-page", "info", page, `${page.pageType} page intentionally or currently contains no code`));
    }
    for (const [index, block] of blocks.entries()) {
      const open = block[0].match(/^<pre\b[^>]*>/i)?.[0] ?? "<pre>";
      const purpose = attribute(open, "data-code-purpose");
      const explained = attribute(open, "data-code-explained") === "true";
      const lineCount = renderedCodeLines(block[1]);
      const language = `${open}${block[1]}`.match(/\blanguage-([a-z0-9-]+)/i)?.[1]?.toLowerCase() ?? null;
      const isDiagram = language === "text" || language === "mermaid";
      if (visibleText(block[1]).length === 0) issues.push(issue("empty-code", "error", page, "contains an empty code block"));
      if (purpose === "tutorial-step" && !explained) {
        issues.push(issue("unexplained-tutorial-code", "error", page, `code block ${index + 1} is a tutorial step without a reader-facing explanation`, { block: index + 1, lineCount }));
      }
      if (lineCount > tutorialLineLimit && purpose !== "raw-reference" && !isDiagram) {
        const reference = page.pageType === "reference";
        issues.push(issue(
          reference ? "unmarked-raw-reference" : "oversized-tutorial-code",
          "error",
          page,
          reference
            ? `code block ${index + 1} is ${lineCount} lines and must be explicitly presented as raw reference`
            : `code block ${index + 1} is ${lineCount} lines; split it into named, explained steps of at most ${tutorialLineLimit} lines`,
          { block: index + 1, lineCount, purpose: purpose ?? "unclassified" },
        ));
      }
    }
  }
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditCodeExamples();
  const counts = printIssues("Code-example audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
