"use client";

import Link from "next/link";
import { useState } from "react";

export type TopicNavGroup = Readonly<{
  label: string;
  items: readonly Readonly<{ id: string; href: string; label: string; depth: number }>[];
}>;

export function TopicNavigation({ activeId, groups, title }: { activeId: string; groups: readonly TopicNavGroup[]; title: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return <>
    <aside className={`topic-navigation${collapsed ? " topic-navigation-collapsed" : ""}${mobileOpen ? " topic-navigation-mobile-open" : ""}`} aria-label={`${title} navigation`}>
      <div className="topic-navigation-head">
        <strong>{title}</strong>
        <button aria-label={`Collapse ${title} navigation`} onClick={() => { setCollapsed(true); setMobileOpen(false); }} type="button">‹</button>
      </div>
      {groups.map((group) => <div className="topic-navigation-group" key={group.label}>
        <p>{group.label}</p>
        {group.items.map((item) => <Link
          aria-current={item.id === activeId ? "page" : undefined}
          className={item.id === activeId ? "active" : ""}
          href={item.href}
          key={item.id}
          style={{ paddingInlineStart: `${14 + item.depth * 12}px` }}
        >{item.label}</Link>)}
      </div>)}
    </aside>
    <button
      aria-expanded={mobileOpen}
      className={`topic-navigation-restore${collapsed ? " visible" : ""}`}
      onClick={() => {
        if (window.matchMedia("(max-width: 960px)").matches) setMobileOpen((current) => !current);
        else setCollapsed(false);
      }}
      type="button"
    ><span aria-hidden="true">☰</span>{title} navigation</button>
  </>;
}

