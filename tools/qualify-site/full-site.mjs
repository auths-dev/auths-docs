import assert from "node:assert/strict";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { verifiedPageGraph } from "../../app/lib/content-graph.ts";
import { siteTree } from "../../app/lib/site-tree.ts";
import { topicLandings } from "../../app/lib/topic-landings.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const workerUrl = new URL("../../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("qualification", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);
const assets = { fetch: async () => new Response("Not found", { status: 404 }) };
const context = { waitUntil() {}, passThroughOnException() {} };
const pagesByPath = new Map(verifiedPageGraph.pages.map((page) => [page.path, page]));
const htmlByPath = new Map();
assert.equal(pagesByPath.size, verifiedPageGraph.pages.length, "canonical routes are not unique");

for (const page of verifiedPageGraph.pages.filter((candidate) => candidate.path !== "/reference/manifest.json")) {
  const response = await worker.fetch(new Request(`http://localhost${page.path}`, { headers: { accept: "text/html" } }), { ASSETS: assets }, context);
  assert.equal(response.status, 200, `${page.path} did not render`);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, `${page.path} is not HTML`);
  const html = await response.text();
  htmlByPath.set(page.path, html);
  assert.match(html, /<html lang="en">/, `${page.path} does not declare its language`);
  assert.match(html, /name="viewport"/, `${page.path} has no responsive viewport`);
  assert.match(html, /<main\b/, `${page.path} has no main landmark`);
  assert.match(html, /<h1\b/, `${page.path} has no primary heading`);
  if (page.section !== "home") {
    const isEmbeddedReference = page.path === "/reference/sdk" || page.path === "/reference/runtime-api";
    if (isEmbeddedReference) {
      assert.match(html, /(?:SDK reference|Runtime API) navigation/i, `${page.path} has no reference navigation`);
      assert.match(html, /class="active"/, `${page.path} has no active reference section`);
    } else {
      assert.match(html, new RegExp(`${page.section === "get-started" ? "Get started" : page.section === "identity-trust" ? "Identity &amp; trust" : page.section === "operations" ? "Production operations" : page.section[0].toUpperCase() + page.section.slice(1)} navigation`), `${page.path} has no topic navigation`);
      assert.match(html, /aria-label="Breadcrumb"/, `${page.path} has no breadcrumb`);
      assert.match(html, /aria-current="page"/, `${page.path} has no active navigation state`);
      if (page.parent !== null) assert.match(html, /aria-label="Previous and next pages"/, `${page.path} has no sequence navigation`);
    }
  }
}

const publishedIds = new Set(verifiedPageGraph.pages.map((page) => page.id));
assert.equal(siteTree.length, verifiedPageGraph.pages.length, "site tree and published page graph differ");
for (const node of siteTree) assert.ok(publishedIds.has(node.id), `unpublished canonical page ${node.id}`);
for (const page of verifiedPageGraph.pages) {
  if (page.parent !== null) assert.ok(publishedIds.has(page.parent), `${page.id} has an unpublished parent`);
  const markdown = page.path === "/" ? "/index.md" : `${page.path}.md`;
  await access(path.join(root, "public", markdown.slice(1)));
}

for (const landing of topicLandings) {
  const landingPage = verifiedPageGraph.pages.find((page) => page.id === landing.page);
  assert.ok(landingPage);
  for (const group of landing.groups) {
    for (const card of group.cards) {
      const target = verifiedPageGraph.pages.find((page) => page.id === card.target);
      assert.ok(target, `${landing.page} links to missing ${card.target}`);
      if (target.section === landingPage.section) assert.equal(target.parent, landing.page, `${card.target} is not a direct child of ${landing.page}`);
      else assert.equal(group.title, "Related topics", `${landing.page} has an unlabelled cross-topic card`);
    }
  }
}

const codeRequired = verifiedPageGraph.pages.filter((page) => page.status === "stable" && ["guide", "quickstart", "integration", "runbook"].includes(page.pageType));
for (const page of codeRequired) {
  assert.ok(page.uses.scenarios.length > 0, `${page.id} has no qualified scenario`);
  const html = htmlByPath.get(page.path);
  assert.match(html, /Tested scenario|quickstart-steps/, `${page.path} renders no qualified code`);
}
for (const page of verifiedPageGraph.pages.filter((candidate) => candidate.pageType === "runbook")) {
  assert.deepEqual(["owner", "preconditions", "commands", "example", "observations", "stop", "recovery", "reconciliation", "retention", "escalation"].filter((id) => !page.sections.some((section) => section.id === id)), [], `${page.id} is an incomplete runbook`);
}

const staticPrefixes = ["/.well-known/", "/downloads/", "/images/"];
const internalLinks = new Set();
for (const [source, html] of htmlByPath) {
  for (const match of html.matchAll(/\shref="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (!href.startsWith("/") || href.startsWith("/_next/")) continue;
    const target = href.split(/[?#]/, 1)[0];
    if (!target) continue;
    internalLinks.add(`${source}\0${target}`);
    if (target.endsWith(".md") || target.endsWith(".json") || target.endsWith(".xml") || target.endsWith(".txt") || staticPrefixes.some((prefix) => target.startsWith(prefix))) {
      await access(path.join(root, "public", target.slice(1)));
    } else {
      assert.ok(pagesByPath.has(target), `${source} links to non-canonical route ${target}`);
    }
  }
}

const incoming = new Set([...internalLinks].map((entry) => entry.split("\0")[1]));
for (const page of verifiedPageGraph.pages.filter((candidate) => candidate.path !== "/" && candidate.path !== "/reference/manifest.json")) {
  assert.ok(incoming.has(page.path), `orphan page ${page.path}`);
}

const journeys = [
  { id: "get-started", paths: ["/get-started", "/get-started/choose", "/get-started/quickstarts/local-rest-effect"] },
  { id: "identity-trust", paths: ["/identity-trust", "/identity-trust/identity-sources", "/identity-trust/identity-sources/raw-public-keys"] },
  { id: "authority", paths: ["/authority", "/authority/create", "/authority/execute", "/authority/receipts/disclosure"] },
  { id: "agents", paths: ["/agents", "/agents/quickstart", "/agents/mcp/protect-server"] },
  { id: "operations", paths: ["/operations", "/operations/deploy-runtime", "/operations/recovery-and-reconciliation", "/operations/incidents/provider-unknown"] },
  { id: "developers", paths: ["/developers", "/developers/sdks", "/developers/sdks/typescript", "/reference/sdk"] },
];
for (const journey of journeys) for (const pagePath of journey.paths) assert.ok(htmlByPath.has(pagePath), `${journey.id} cannot reach ${pagePath}`);

const sourceHead = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
const stylesheet = await readFile(path.join(root, "app", "globals.css"), "utf8");
assert.match(stylesheet, /@media \(max-width: 960px\)[\s\S]*?\.topic-shell/, "topic shell has no responsive layout contract");
assert.match(stylesheet, /@media \(max-width: 980px\)[\s\S]*?\.sdk-reference-shell/, "reference shell has no responsive layout contract");
assert.match(stylesheet, /@media \(prefers-reduced-motion: reduce\)/, "site has no reduced-motion contract");
const topicNavigationRule = stylesheet.match(/\.topic-navigation \{([\s\S]*?)\n\}/)?.[1] ?? "";
const siteFrameRule = stylesheet.match(/\.site-frame \{([\s\S]*?)\n\}/)?.[1] ?? "";
assert.match(topicNavigationRule, /position: sticky;/, "topic navigation does not remain visible beside long pages");
assert.match(topicNavigationRule, /height: calc\(100vh - var\(--header-height\)\);/, "topic navigation is not bounded to the viewport");
assert.match(topicNavigationRule, /overflow-y: auto;/, "topic navigation cannot scroll independently");
assert.doesNotMatch(siteFrameRule, /overflow(?:-y)?: hidden;/, "site frame disables sticky topic navigation");
const report = {
  schema: "auths.docs.site-qualification/1",
  sourceHead,
  contractDigest: verifiedPageGraph.contractDigest,
  pages: verifiedPageGraph.pages.length,
  htmlPages: htmlByPath.size,
  internalLinks: internalLinks.size,
  orphans: 0,
  qualifiedCodePages: codeRequired.length,
  runbooks: verifiedPageGraph.pages.filter((page) => page.pageType === "runbook").length,
  markdownPages: verifiedPageGraph.pages.length,
  accessibility: { status: "structurally-qualified", checks: ["document-language", "main-landmark", "primary-heading", "labelled-navigation", "active-navigation", "reduced-motion"] },
  responsive: { status: "stylesheet-contract-qualified", checks: ["viewport", "sticky-topic-navigation", "topic-shell-breakpoint", "reference-shell-breakpoint"] },
  readerJourneys: journeys.map((journey) => ({ id: journey.id, status: "route-and-content-qualified", paths: journey.paths })),
  checks: ["canonical-routes", "topic-navigation", "breadcrumbs", "previous-next", "landing-intent", "page-contracts", "qualified-code", "runbooks", "internal-links", "markdown", "machine-surfaces", "accessibility-structure", "responsive-contract"],
  knownLimits: ["Automated reader journeys qualify route and content availability; moderated unfamiliar-reader usability research remains a release activity.", "Responsive interaction and assistive-technology behavior require browser-level qualification in the deployment pipeline."],
};
await mkdir(path.join(root, "outputs"), { recursive: true });
await writeFile(path.join(root, "outputs", "site-qualification-report.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(`site qualification passed: ${report.pages} pages, ${report.internalLinks} internal links, ${report.orphans} orphans`);
