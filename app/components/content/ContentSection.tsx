import Link from "next/link";
import type { ContentSection as ContentSectionModel } from "../../../schemas/content";
import { TestedExample } from "../TestedExample";
import { CodeGroup } from "../CodeGroup";
import { quickstartByScenario } from "../../lib/quickstarts";
import { assuranceClaims } from "../../lib/content-graph";
import { AssuranceClaimPanel } from "../AssuranceClaimPanel";

const labels = {
  "editorial-narrative": "Editorial",
  "generated-fact": "Generated fact",
  "tested-scenario": "Tested scenario",
} as const;

export function ContentSection({ section }: { section: ContentSectionModel }) {
  const qualified = section.provenance === "tested-scenario" ? quickstartByScenario(section.scenario) : null;
  const scenarioRoutes: Record<string, string> = {
    "auths.scenario.rest-effect/1": "/get-started/quickstarts/local-rest-effect",
    "auths.scenario.delegation/1": "/get-started/quickstarts/agent-delegation",
    "auths.scenario.receipt-verification/1": "/get-started/quickstarts/offline-verification",
  };
  return (
    <section className="editorial-section" data-provenance={section.provenance} id={section.id}>
      <div className="content-provenance" title={`Content provenance: ${labels[section.provenance]}`}>
        {labels[section.provenance]}
      </div>
      <h2>{section.title}</h2>
      {section.provenance === "editorial-narrative" && section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.provenance === "generated-fact" && section.factKind === "claim" && (() => {
        const claim = assuranceClaims.find((candidate) => candidate.id === section.fact);
        if (!claim) throw new TypeError(`unknown assurance claim ${section.fact}`);
        return <AssuranceClaimPanel claim={claim} />;
      })()}
      {section.provenance === "generated-fact" && section.factKind !== "claim" && <div className="generated-fact-reference"><code>{section.fact}</code><span>Resolved from the selected Auths release</span></div>}
      {section.provenance === "tested-scenario" && <TestedExample scenario={section.scenario as `auths.scenario.${string}/${number}`}>
        <p>This step is backed by installed Rust, TypeScript, and Python consumers with a normalized outcome.</p>
        {qualified && <CodeGroup snippets={([
          ["Rust", "rust"],
          ["TypeScript", "typescript"],
          ["Python", "python"],
        ] as const).map(([label, language]) => ({ label, language, code: qualified.sources.execute[language] }))} />}
        <Link className="text-link" href={scenarioRoutes[section.scenario] ?? (qualified ? `/get-started/quickstarts/${qualified.slug}` : "/developers/testing")}>Open the tested scenario <span aria-hidden="true">→</span></Link>
      </TestedExample>}
    </section>
  );
}
