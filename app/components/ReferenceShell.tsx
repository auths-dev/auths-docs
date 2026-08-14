"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

export type ReferenceNavItem = Readonly<{
  id?: string;
  label: string;
  prefix?: string;
}>;

export type ReferenceNavGroup = Readonly<{
  label: string;
  items: readonly ReferenceNavItem[];
}>;

export function ReferenceShell({
  children,
  filterLabel,
  groups,
  initialSection = "introduction",
  title,
}: {
  children: ReactNode;
  filterLabel: string;
  groups: readonly ReferenceNavGroup[];
  initialSection?: string;
  title: string;
}) {
  const [activeSection, setActiveSection] = useState(initialSection);
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const observed = Array.from(document.querySelectorAll<HTMLElement>("[data-reference-section]"));
    const updateActiveSection = () => {
      const current = observed.reduce(
        (active, section) => section.getBoundingClientRect().top <= 220 ? section.id : active,
        observed[0]?.id ?? initialSection,
      );
      setActiveSection(current);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [initialSection]);

  const matches = (label: string) => label.toLowerCase().includes(query.trim().toLowerCase());

  return (
    <div
      className={[
        "sdk-reference-shell",
        navCollapsed ? "sdk-nav-collapsed" : "",
        mobileOpen ? "sdk-nav-mobile-open" : "",
      ].filter(Boolean).join(" ")}
    >
      <aside className="sdk-reference-nav" aria-label={`${title} navigation`}>
        <div className="sdk-nav-head">
          <strong>{title}</strong>
          <button
            aria-label={`Collapse ${title.toLowerCase()} navigation`}
            onClick={() => {
              setNavCollapsed(true);
              setMobileOpen(false);
            }}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
        </div>
        <label className="sdk-nav-search">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label={`Filter ${title.toLowerCase()}`}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={filterLabel}
            value={query}
          />
        </label>
        {groups.map((group) => {
          const items = group.items.filter((item) => matches(item.label));
          if (items.length === 0) return null;
          return (
            <div className="reference-nav-group" key={group.label}>
              <p>{group.label}</p>
              {items.map((item) => item.id ? (
                <a className={activeSection === item.id ? "active" : ""} href={`#${item.id}`} key={item.label}>
                  {item.prefix && <span>{item.prefix}</span>}
                  {item.label}
                </a>
              ) : <span key={item.label}>{item.label}</span>)}
            </div>
          );
        })}
      </aside>

      <button
        aria-expanded={mobileOpen}
        className="sdk-nav-restore"
        onClick={() => {
          if (window.matchMedia("(max-width: 980px)").matches) {
            setMobileOpen((current) => !current);
          } else {
            setNavCollapsed(false);
            setMobileOpen(false);
          }
        }}
        type="button"
      >
        <span aria-hidden="true">☰</span>
        {title} navigation
      </button>

      <main className="sdk-reference-main">{children}</main>
    </div>
  );
}
