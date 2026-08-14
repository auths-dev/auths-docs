import Link from "next/link";
import type { ReactNode } from "react";
import { OutcomeHero, SecurityCallout } from "./foundation";
import { PageActions } from "./PageActions";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function JourneyPage({
  eyebrow,
  title,
  description,
  source,
  steps,
  security,
  next,
}: {
  eyebrow: string;
  title: string;
  description: string;
  source: string;
  steps: readonly Readonly<{ title: string; body: ReactNode }>[];
  security: ReactNode;
  next: Readonly<{ href: string; label: string }>;
}) {
  return (
    <div className="site-frame journey-site">
      <SiteHeader compact />
      <main className="journey-main">
        <OutcomeHero eyebrow={eyebrow} title={title}><p>{description}</p></OutcomeHero>
        <PageActions source={source} />
        <ol className="journey-steps">
          {steps.map((step, index) => (
            <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{step.title}</h2>{step.body}</div></li>
          ))}
        </ol>
        <SecurityCallout>{security}</SecurityCallout>
        <Link className="button button-primary journey-next" href={next.href}>{next.label}<span aria-hidden="true">→</span></Link>
      </main>
      <SiteFooter />
    </div>
  );
}
