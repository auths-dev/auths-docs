import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileExists, issue, isDirectInvocation, loadContext, printIssues, root } from "./context.mjs";

export async function auditMachineSurfaces() {
  const { graph } = await loadContext();
  const issues = [];
  const search = JSON.parse(await readFile(path.join(root, "public", "search-index.json"), "utf8"));
  const manifest = JSON.parse(await readFile(path.join(root, "public", "reference-manifest.json"), "utf8"));
  const discovery = JSON.parse(await readFile(path.join(root, "public", ".well-known", "auths-docs.json"), "utf8"));
  const ownership = JSON.parse(await readFile(path.join(root, "public", ".auths-docs-generated.json"), "utf8"));
  const searchPaths = new Set((search.pages ?? []).map((entry) => entry.path));
  const manifestPaths = new Set((manifest.pages ?? []).map((entry) => entry.url));
  const ownershipFiles = Array.isArray(ownership.files) ? ownership.files : [];
  const ownedFiles = new Set(ownershipFiles);
  if (!Array.isArray(ownership.files)) issues.push(issue("generated-ownership", "error", "/.auths-docs-generated.json", "does not contain a file inventory"));
  if (ownedFiles.size !== ownershipFiles.length) issues.push(issue("generated-ownership", "error", "/.auths-docs-generated.json", "claims the same output more than once"));

  for (const page of graph.pages) {
    const markdownPath = page.path === "/" ? "/index.md" : `${page.path}.md`;
    if (!(await fileExists(path.join(root, "public", markdownPath.slice(1))))) issues.push(issue("markdown-twin", "error", page, `is missing ${markdownPath}`));
    if (!ownedFiles.has(markdownPath.slice(1))) issues.push(issue("generated-ownership", "error", page, `${markdownPath} is not owned by the v2 projector`));
    if (!searchPaths.has(page.path)) issues.push(issue("search-coverage", "error", page, "is missing from search-index.json"));
    if (!manifestPaths.has(page.path)) issues.push(issue("manifest-coverage", "error", page, "is missing from reference-manifest.json"));
  }

  for (const target of ["/.auths-docs-generated.json", "/.well-known/auths-docs.json", "/llms.txt", "/llms-full.txt", "/sitemap.xml", "/robots.txt", "/reference-manifest.json", "/search-index.json"]) {
    if (!(await fileExists(path.join(root, "public", target.slice(1))))) issues.push(issue("discovery-file", "error", target, "required machine-readable surface is missing"));
    if (!ownedFiles.has(target.slice(1))) issues.push(issue("generated-ownership", "error", target, "is not owned by the v2 projector"));
  }
  if (ownership.schema !== "auths.docs.generated-files/1") issues.push(issue("generated-ownership", "error", "/.auths-docs-generated.json", "uses an unsupported ownership schema"));
  if (ownership.sourceCommit !== graph.sourceCommit || ownership.contractDigest !== graph.contractDigest) {
    issues.push(issue("generated-ownership", "error", "/.auths-docs-generated.json", "does not identify the selected product snapshot"));
  }
  for (const file of ownedFiles) {
    if (!(await fileExists(path.join(root, "public", file)))) issues.push(issue("generated-ownership", "error", `/${file}`, "is claimed by the projector but missing"));
  }
  if (discovery.contractDigest !== graph.contractDigest) issues.push(issue("contract-digest", "error", "/.well-known/auths-docs.json", "does not identify the selected release contract"));
  if (!discovery.manifest || !discovery.search || !discovery.markdown) issues.push(issue("discovery-links", "error", "/.well-known/auths-docs.json", "does not link every machine-readable entry point"));
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditMachineSurfaces();
  const counts = printIssues("Machine-surface audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
