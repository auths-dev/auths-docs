import { CheckCircleIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

export function TestedExample({ scenario, children }: { scenario: `auths.scenario.${string}/${number}`; children: ReactNode }) {
  return (
    <section className="tested-example" data-scenario={scenario}>
      <header><CheckCircleIcon aria-hidden="true" size={16} weight="fill" /><span>Qualified across Rust, TypeScript, and Python</span></header>
      {children}
    </section>
  );
}
