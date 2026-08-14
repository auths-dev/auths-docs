import type { ReactNode } from "react";

export function OutcomeHero({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return <header className="outcome-hero"><p className="kicker">{eyebrow}</p><h1>{title}</h1><div>{children}</div></header>;
}

export function SecurityCallout({ title = "Security boundary", children }: { title?: string; children: ReactNode }) {
  return <aside className="security-callout"><strong>{title}</strong><div>{children}</div></aside>;
}

export function FailurePath({ outcome, children }: { outcome: "denied" | "indeterminate" | "recoverable"; children: ReactNode }) {
  return <aside className={`failure-path failure-${outcome}`}><strong>{outcome}</strong><div>{children}</div></aside>;
}

export function VersionBadge({ children }: { children: ReactNode }) {
  return <span className="version-badge">{children}</span>;
}

export function AvailabilityBadge({ state }: { state: "stable" | "experimental" | "qualified" }) {
  return <span className={`availability-badge availability-${state}`}>{state}</span>;
}

export function Diagram({ children, description }: { children: ReactNode; description: string }) {
  return <figure className="diagram"><div aria-hidden="true">{children}</div><figcaption>{description}</figcaption></figure>;
}
