import { issue, isDirectInvocation, loadContext, mainHtml, matches, printIssues } from "./context.mjs";

export async function auditNavigation() {
  const { graph, rendered, stylesheet } = await loadContext();
  const issues = [];
  const incoming = new Map(graph.pages.map((page) => [page.path, 0]));

  for (const { page, status, contentType, html } of rendered.values()) {
    if (status !== 200) issues.push(issue("route-status", "error", page, `rendered with HTTP ${status}`));
    if (!/^text\/html\b/i.test(contentType)) issues.push(issue("route-content-type", "error", page, `rendered as ${contentType || "no content type"}`));

    const isHome = page.path === "/";
    if (!isHome && !/class="topic-navigation(?:\s|")/.test(html)) {
      issues.push(issue("left-navigation", "error", page, "has no topic left-hand navigation"));
    }
    if (!isHome && !/class="topic-navigation-restore/.test(html)) {
      issues.push(issue("navigation-restore", "error", page, "has no control to restore a collapsed or mobile navigation"));
    }
    if (!isHome && !/aria-label="Breadcrumb"/.test(html)) {
      issues.push(issue("breadcrumbs", "error", page, "has no breadcrumb trail"));
    }
    if (!isHome && !/aria-current="page"/.test(html)) {
      issues.push(issue("active-navigation", "error", page, "does not identify the active page"));
    }
    if (page.parent !== null && !/aria-label="Previous and next pages"/.test(html)) {
      issues.push(issue("sequence-navigation", "error", page, "has no previous/next navigation"));
    }

    for (const [, href] of matches(mainHtml(html), /\shref="([^"]+)"/g)) {
      const target = href.replaceAll("&amp;", "&").split(/[?#]/, 1)[0];
      if (incoming.has(target)) incoming.set(target, incoming.get(target) + 1);
    }
  }

  for (const page of graph.pages) {
    if (page.path !== "/" && page.path !== "/reference/manifest.json" && incoming.get(page.path) === 0) {
      issues.push(issue("orphan-page", "error", page, "has no incoming link from another page body"));
    }
  }

  const siteFrame = stylesheet.match(/\.site-frame \{([\s\S]*?)\n\}/)?.[1] ?? "";
  const topicNav = stylesheet.match(/\.topic-navigation \{([\s\S]*?)\n\}/)?.[1] ?? "";
  if (!/position: sticky;/.test(topicNav)) issues.push(issue("sticky-navigation", "error", "<shared topic shell>", "left navigation is not sticky"));
  if (!/height: calc\(100vh - var\(--header-height\)\);/.test(topicNav)) issues.push(issue("viewport-navigation", "error", "<shared topic shell>", "left navigation is not viewport-bounded"));
  if (!/overflow-y: auto;/.test(topicNav)) issues.push(issue("navigation-overflow", "error", "<shared topic shell>", "long navigation cannot scroll independently"));
  if (/overflow(?:-y)?: hidden;/.test(siteFrame)) issues.push(issue("sticky-ancestor", "error", "<shared site frame>", "ancestor overflow disables sticky navigation"));
  if (!/@media \(max-width: 960px\)[\s\S]*?\.topic-navigation-restore[\s\S]*?display: inline-flex;/.test(stylesheet)) {
    issues.push(issue("mobile-navigation", "error", "<shared topic shell>", "mobile navigation has no visible restore control"));
  }
  return issues;
}

if (isDirectInvocation(import.meta.url)) {
  const issues = await auditNavigation();
  const counts = printIssues("Navigation audit", issues);
  if (counts.error > 0) process.exitCode = 1;
}
