import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const navigation = JSON.parse(await readFile(path.join(root, "content-v2", "navigation.json"), "utf8"));
const homepage = JSON.parse(await readFile(path.join(root, "content-v2", navigation.home.source), "utf8"));
const snapshot = JSON.parse(await readFile(path.join(root, "product-snapshot", "snapshot.json"), "utf8"));
const frontmatter = (source) => Object.fromEntries(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1].split(/\r?\n/).filter(Boolean).map((line) => {
  const separator = line.indexOf(":");
  return [line.slice(0, separator).trim(), line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, "")];
}) ?? []);
const registeredPages = [];
for (const section of navigation.sections) for (const group of section.groups) for (const entry of group.pages) {
  const source = await readFile(path.join(root, "content-v2", entry.source), "utf8");
  const metadata = frontmatter(source);
  registeredPages.push({
    id: entry.path.slice(1).replaceAll("/", ":"),
    path: entry.path,
    title: metadata.title,
    description: metadata.description,
    pageType: entry.path === section.path || section.id === "examples" ? "landing" : section.id === "start" ? (entry.path.includes("quickstart") || /<(?:Recipe|RepositoryExample)\b/.test(source) ? "quickstart" : "concept") : section.id === "guides" ? "guide" : section.id === "concepts" ? "concept" : "reference",
    parent: entry.path === section.path ? null : section.path,
    section: section.id,
    group: group.label,
    source: entry.source,
    requiresCode: /<Recipe\b/.test(source),
  });
}
export const htmlPages = [{ id: "home", path: navigation.home.path, title: homepage.title, description: homepage.description, pageType: "landing", parent: null, section: "home", group: "Home", source: navigation.home.source, requiresCode: true }, ...registeredPages];
const pageGraph = Object.freeze({ schema: "auths.docs.page-graph/2", sourceCommit: snapshot.sourceCommit, contractDigest: snapshot.contractDigest, pages: Object.freeze(htmlPages) });

let contextPromise;

export function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&nbsp;", " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

export function withoutExecutableMarkup(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ");
}

export function mainHtml(html) {
  const clean = withoutExecutableMarkup(html);
  return clean.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
}

export function visibleText(html, { excludeCode = false } = {}) {
  let value = withoutExecutableMarkup(html);
  if (excludeCode) value = value.replace(/<(?:pre|code)\b[\s\S]*?<\/(?:pre|code)>/gi, " ");
  return decodeHtml(value.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

export function words(value) {
  return value.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];
}

export function countWords(value) {
  return words(value).length;
}

export function matches(html, expression) {
  return [...html.matchAll(expression)];
}

export function attribute(tag, name) {
  return tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`, "i"))?.slice(1).find((value) => value !== undefined) ?? null;
}

export function issue(check, severity, page, message, details = {}) {
  return { check, severity, path: typeof page === "string" ? page : page.path, message, ...details };
}

export function printIssues(name, issues) {
  const rank = { error: 0, warning: 1, info: 2 };
  const ordered = [...issues].sort((left, right) => rank[left.severity] - rank[right.severity] || left.path.localeCompare(right.path) || left.check.localeCompare(right.check));
  const counts = Object.fromEntries(["error", "warning", "info"].map((severity) => [severity, ordered.filter((item) => item.severity === severity).length]));
  console.log(`\n${name}: ${counts.error} errors, ${counts.warning} warnings, ${counts.info} notices`);
  if (ordered.length === 0) console.log("  no offending pages");
  for (const item of ordered) console.log(`  [${item.severity.toUpperCase()}] ${item.path} — ${item.message}`);
  return counts;
}

export function isDirectInvocation(metaUrl) {
  return process.argv[1] !== undefined && pathToFileURL(path.resolve(process.argv[1])).href === metaUrl;
}

export async function fileExists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

export async function loadContext() {
  contextPromise ??= (async () => {
    const workerPath = path.join(root, "dist", "server", "index.js");
    if (!(await fileExists(workerPath))) throw new Error("built site is missing; run npm run build before the audit");
    const workerUrl = pathToFileURL(workerPath);
    workerUrl.searchParams.set("audit", `${process.pid}-${Date.now()}`);
    const { default: worker } = await import(workerUrl.href);
    const assets = { fetch: async () => new Response("Not found", { status: 404 }) };
    const execution = { waitUntil() {}, passThroughOnException() {} };
    const rendered = new Map();
    for (const page of htmlPages) {
      const response = await worker.fetch(new Request(`http://localhost${page.path}`, { headers: { accept: "text/html" } }), { ASSETS: assets }, execution);
      rendered.set(page.path, { page, status: response.status, contentType: response.headers.get("content-type") ?? "", html: await response.text() });
    }
    return {
      graph: pageGraph,
      rendered,
      stylesheet: await readFile(path.join(root, "app", "globals.css"), "utf8"),
    };
  })();
  return contextPromise;
}
