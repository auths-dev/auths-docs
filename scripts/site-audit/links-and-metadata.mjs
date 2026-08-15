import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { decodeHtml, fileExists, issue, isDirectInvocation, loadContext, matches, printIssues, root, withoutExecutableMarkup } from "./context.mjs";

export async function auditLinksAndMetadata() {
  const { graph, rendered } = await loadContext();
  const issues = [];
  const pages = new Map(graph.pages.map((page) => [page.path, page]));
  const titles = new Map();
  const incoming = new Map(graph.pages.map((page) => [page.path, 0]));

  for (const { page, html } of rendered.values()) {
    const clean = withoutExecutableMarkup(html);
    const title = decodeHtml(clean.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
    const description = clean.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] ?? clean.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i)?.[1] ?? "";
    if (!title) issues.push(issue("page-title", "error", page, "has no document title"));
    else {
      const routes = titles.get(title) ?? [];
      routes.push(page.path);
      titles.set(title, routes);
      if (page.path !== "/" && title === "Auths Documentation") issues.push(issue("generic-title", "warning", page, "uses the generic site title"));
    }
    if (!description) issues.push(issue("meta-description", "warning", page, "has no meta description"));
    if (!/<link[^>]+rel="canonical"/.test(clean)) issues.push(issue("canonical-link", "warning", page, "has no canonical URL metadata"));

    const targetIds = new Set(matches(clean, /\sid="([^"]+)"/g).map((match) => match[1]));
    for (const [, rawHref] of matches(clean, /<a\b[^>]*\shref="([^"]+)"[^>]*>/gi)) {
      const href = rawHref.replaceAll("&amp;", "&");
      if (!href.startsWith("/")) continue;
      const [target, fragment] = href.split("#", 2);
      const pathname = target.split("?", 1)[0] || page.path;
      if (pages.has(pathname)) {
        incoming.set(pathname, incoming.get(pathname) + 1);
        if (fragment && pathname === page.path && !targetIds.has(fragment)) issues.push(issue("broken-fragment", "error", page, `links to missing #${fragment}`));
      } else if (/\.(?:md|json|xml|txt|png|svg|ico)$/.test(pathname) || pathname.startsWith("/.well-known/") || pathname.startsWith("/downloads/") || pathname.startsWith("/images/")) {
        if (!(await fileExists(path.join(root, "public", pathname.slice(1))))) issues.push(issue("missing-static-target", "error", page, `links to missing ${pathname}`));
      } else {
        issues.push(issue("broken-route", "error", page, `links to non-canonical route ${pathname}`));
      }
    }
  }

  for (const [title, routes] of titles) {
    if (routes.length > 1) for (const route of routes) issues.push(issue("duplicate-title", "warning", route, `shares document title “${title}” with ${routes.length - 1} other pages`));
  }
  for (const page of graph.pages) {
    if (page.path !== "/" && page.path !== "/reference/manifest.json" && incoming.get(page.path) === 0) issues.push(issue("orphan-page", "error", page, "has no incoming internal link"));
  }

  const sitemap = await readFile(path.join(root, "public", "sitemap.xml"), "utf8");
  for (const page of graph.pages.filter((candidate) => candidate.path !== "/reference/manifest.json")) {
    if (!sitemap.includes(page.path === "/" ? "https://docs.auths.dev/" : `https://docs.auths.dev${page.path}`)) issues.push(issue("sitemap-coverage", "error", page, "is missing from sitemap.xml"));
  }
  await access(path.join(root, "public", "robots.txt"));
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditLinksAndMetadata();
  const counts = printIssues("Link and metadata audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
