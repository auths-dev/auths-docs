import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assuranceClaims, verifiedPageGraph } from "../../app/lib/content-graph.ts";
import contract from "../../contracts/product-contract.fixture.json" with { type: "json" };

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const pages = [...verifiedPageGraph.pages].sort((left, right) => left.path.localeCompare(right.path));
const home = pages.find((page) => page.path === "/");
if (!home) throw new TypeError("documentation graph has no home page");
await writeFile(path.join(root, "public", "index.md"), `# ${home.title}\n\n${home.description}\n\n_Page identity: ${home.id} · Contract digest: ${verifiedPageGraph.contractDigest}_\n`);
const search = {
  schema: "auths.docs.search-index/1",
  contractDigest: verifiedPageGraph.contractDigest,
  synonyms: {
    permission: ["authority", "authorization"],
    agent: ["delegate", "actor"],
    audit: ["receipt", "evidence"],
    api: ["runtime", "endpoint"],
    sdk: ["rust", "typescript", "python"],
  },
  pages: pages.map(({ id, path: pagePath, title, description, section }) => ({ id, path: pagePath, title, description, section })),
};
await writeFile(path.join(root, "public", "search-index.json"), `${JSON.stringify(search, null, 2)}\n`);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((page) => `  <url><loc>https://docs.auths.dev${page.path}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
await writeFile(path.join(root, "public", "sitemap.xml"), sitemap);

const llms = [
  "# Auths documentation",
  "",
  "> Canonical, release-pinned documentation for people and agents.",
  "",
  ...pages.map((page) => `- [${page.title}](${page.path === "/" ? "/index.md" : `${page.path}.md`}) — ${page.description}`),
  "",
].join("\n");
await writeFile(path.join(root, "public", "llms.txt"), llms);

const markdown = [];
for (const page of pages.filter((candidate) => candidate.path !== "/")) {
  try {
    markdown.push(await readFile(path.join(root, "public", `${page.path.slice(1)}.md`), "utf8"));
  } catch {
    continue;
  }
}
await writeFile(path.join(root, "public", "llms-full.txt"), markdown.join("\n\n---\n\n").slice(0, 48_000));

const canonical = (pagePath) => pagePath === "/" ? "/" : pagePath;
const manifest = {
  schema: "auths.docs.reference-manifest/1",
  contractDigest: verifiedPageGraph.contractDigest,
  pages: pages.map((page) => ({ id: page.id, url: canonical(page.path), markdown: page.path === "/" ? "/index.md" : `${page.path}.md` })),
  operations: contract.operations.map((operation) => ({ id: operation.id, url: "/reference/sdk" })),
  endpoints: contract.runtimeFacts.endpoints.map((endpoint) => ({ id: endpoint.id, url: "/reference/runtime-api" })),
  scenarios: contract.scenarios.map((scenario) => {
    const page = pages.find((candidate) => candidate.uses.scenarios.includes(scenario.id));
    return { id: scenario.id, url: page?.path ?? "/developers/testing" };
  }),
  claims: assuranceClaims.map((claim) => {
    const page = pages.find((candidate) => candidate.uses.claims.includes(claim.id));
    return { id: claim.id, url: page?.path ?? "/reference/evidence", evidence: claim.evidence, sha256: claim.evidenceSha256 };
  }),
};
await mkdir(path.join(root, "public", "reference"), { recursive: true });
const manifestBytes = `${JSON.stringify(manifest, null, 2)}\n`;
await writeFile(path.join(root, "public", "reference-manifest.json"), manifestBytes);
await writeFile(path.join(root, "public", "reference", "manifest.json"), manifestBytes);

await mkdir(path.join(root, "public", ".well-known"), { recursive: true });
await writeFile(path.join(root, "public", ".well-known", "auths-docs.json"), `${JSON.stringify({
  schema: "auths.docs.discovery/1",
  contractDigest: verifiedPageGraph.contractDigest,
  canonicalBase: "https://docs.auths.dev",
  markdown: "/<page>.md",
  search: "/search-index.json",
  sitemap: "/sitemap.xml",
  manifest: "/reference/manifest.json",
  claims: assuranceClaims.map((claim) => claim.id),
}, null, 2)}\n`);
