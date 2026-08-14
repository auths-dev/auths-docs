import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { verifiedPageGraph } from "../../app/lib/content-graph.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const pages = [...verifiedPageGraph.pages].sort((left, right) => left.path.localeCompare(right.path));
const search = {
  schema: "auths.docs.search-index/1",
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

