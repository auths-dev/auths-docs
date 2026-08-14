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
        <Link className="active" href="/guides/protect-rest-effect">Protect a REST effect</Link>
        <span>Delegate to an agent</span>
        <span>Verify a receipt</span>
        <p>CONCEPTS</p>
        <span>Exact effects</span>
        <span>Identity vs authority</span>
        <span>Outcomes</span>
        <p>REFERENCE</p>
        <span>Rust SDK</span>
        <span>TypeScript SDK</span>
        <span>Python SDK</span>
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
