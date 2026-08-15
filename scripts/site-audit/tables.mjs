import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { attribute, issue, isDirectInvocation, loadContext, matches, printIssues, root } from "./context.mjs";

async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(target) : [target];
  }));
  return nested.flat();
}

function authoredTableCount(source) {
  const lines = source.split(/\r?\n/);
  return lines.filter((line, index) => /^\s*\|.+\|\s*$/.test(line) && /^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/.test(lines[index + 1] ?? "")).length;
}

export async function auditTables() {
  const { rendered } = await loadContext();
  const issues = [];

  for (const { page, html } of rendered.values()) {
    const tables = matches(html, /(<table\b[^>]*>)([\s\S]*?)<\/table>/gi);
    const regions = matches(html, /<div\b[^>]*class="[^"]*\bdocs-table-region\b[^"]*"[^>]*>/gi);

    for (const table of tables) {
      const tag = table[1];
      const body = table[2];
      const classes = attribute(tag, "class")?.split(/\s+/) ?? [];
      if (!classes.includes("docs-table") || attribute(tag, "data-docs-table") !== "true") {
        issues.push(issue("unstyled-table", "error", page, "contains a table that bypasses the shared documentation table component"));
      }
      if (!/<thead\b/i.test(body) || !/<tbody\b/i.test(body)) {
        issues.push(issue("table-sections", "error", page, "contains a table without explicit header and body sections"));
      }
      const headers = matches(body, /<th\b[^>]*>/gi).map((match) => match[0]);
      if (headers.length === 0) {
        issues.push(issue("table-headers", "error", page, "contains a table without semantic header cells"));
      } else if (headers.some((header) => !["col", "row"].includes(attribute(header, "scope") ?? ""))) {
        issues.push(issue("table-header-scope", "error", page, "contains a table header without an explicit col or row scope"));
      }
    }

    if (regions.length !== tables.length) {
      issues.push(issue("table-overflow-region", "error", page, `renders ${tables.length} tables but ${regions.length} labelled responsive table regions`));
    }

    if (page.source.endsWith(".mdx")) {
      const authored = authoredTableCount(await readFile(path.join(root, "content-v2", page.source), "utf8"));
      if (tables.length < authored) {
        issues.push(issue("authored-table-rendering", "error", page, `authors ${authored} Markdown tables but renders only ${tables.length}`));
      }
    }
  }

  for (const file of (await sourceFiles(path.join(root, "app"))).filter((target) => /\.[jt]sx$/.test(target))) {
    if (file.endsWith(path.join("docs", "DocsTable.tsx"))) continue;
    const source = await readFile(file, "utf8");
    if (/<table\b/.test(source)) {
      issues.push(issue("table-component-bypass", "error", path.relative(root, file), "creates a raw table instead of using DocsTable"));
    }
  }

  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditTables();
  const counts = printIssues("Table presentation audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
