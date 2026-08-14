"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";

export function DocsLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className={[
        "docs-layout",
        collapsed ? "docs-nav-collapsed" : "",
        mobileOpen ? "docs-nav-mobile-open" : "",
      ].filter(Boolean).join(" ")}
    >
      <aside className="docs-sidebar" aria-label="Guide navigation">
        <div className="docs-sidebar-head">
          <strong>Documentation</strong>
          <button
            aria-label="Collapse documentation navigation"
            onClick={() => {
              setCollapsed(true);
              setMobileOpen(false);
            }}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
        </div>
        <p>START</p>
        <Link className="active" href="/get-started/quickstarts/local-rest-effect">Protect a REST effect</Link>
        <Link href="/get-started/quickstarts/agent-delegation">Delegate to an agent</Link>
        <Link href="/get-started/quickstarts/offline-verification">Verify a receipt</Link>
        <p>CONCEPTS</p>
        <Link href="/authority/model">Five nouns</Link>
        <Link href="/identity-trust/how-it-works">Identity vs authority</Link>
        <Link href="/operations">Outcomes and recovery</Link>
        <p>REFERENCE</p>
        <Link href="/reference/sdk">SDK reference</Link>
      </aside>

      <button
        aria-expanded={mobileOpen}
        className="docs-nav-restore"
        onClick={() => {
          if (window.matchMedia("(max-width: 900px)").matches) {
            setMobileOpen((current) => !current);
          } else {
            setCollapsed(false);
            setMobileOpen(false);
          }
        }}
        type="button"
      >
        <span aria-hidden="true">☰</span>
        Navigation
      </button>

      <main className="guide-main">{children}</main>

      <aside className="page-outline" aria-label="On this page">
        <p>ON THIS PAGE</p>
        <a href="#install">Install</a>
        <a href="#describe">Describe the effect</a>
        <a href="#execute">Execute once</a>
        <a href="#prove">What Auths proved</a>
        <a href="#failure-paths">Failure paths</a>
      </aside>
    </div>
  );
}
