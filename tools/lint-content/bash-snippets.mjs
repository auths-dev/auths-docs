import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import process from "node:process";
import ts from "typescript";

const root = process.cwd();
const extensions = new Set([".ts", ".tsx", ".md", ".mdx"]);
const failures = [];

function checkSnippet(value, file, offset, source) {
  const lines = value.trim().split("\n");
  const line = source.slice(0, offset).split("\n").length;
  if (lines.length < 2) failures.push(`${file}:${line}: Bash snippet must span multiple lines`);
  if (lines.some((entry) => /(?:&&|;\s*$)/u.test(entry) && !entry.trimStart().startsWith("#"))) {
    failures.push(`${file}:${line}: Bash snippet must place each command on its own line`);
  }
}

async function filesBelow(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesBelow(path) : extensions.has(extname(path)) ? [path] : [];
  }));
  return nested.flat();
}

const files = (await Promise.all(["app", "content-v2"].map((directory) => filesBelow(join(root, directory))))).flat();
for (const filePath of files) {
  const file = relative(root, filePath);
  const source = await readFile(filePath, "utf8");

  if (file.endsWith(".ts") || file.endsWith(".tsx")) {
    const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const visit = (node) => {
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "parseBashSnippet") {
        const argument = node.arguments[0];
        if (argument && (ts.isStringLiteral(argument) || ts.isNoSubstitutionTemplateLiteral(argument))) {
          checkSnippet(argument.text, file, argument.getStart(sourceFile), source);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sourceFile);
  }

  for (const group of source.matchAll(/<CodeGroup\b[\s\S]*?\/>/gu)) {
    if (!/\bisBash\b/u.test(group[0])) continue;
    for (const match of group[0].matchAll(/code:\s*"((?:\\.|[^"\\])*)"/gu)) {
      checkSnippet(JSON.parse(`"${match[1]}"`), file, group.index + match.index, source);
    }
  }

  for (const match of source.matchAll(/```(?:bash|sh|shell)\s*\n([\s\S]*?)```/gu)) {
    checkSnippet(match[1], file, match.index, source);
  }
}

if (failures.length > 0) {
  process.stderr.write(`${failures.join("\n")}\n`);
  process.exit(1);
}

process.stdout.write("Bash snippet policy passed\n");
