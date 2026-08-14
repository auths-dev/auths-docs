import type { ContentSection as ContentSectionModel } from "../../../schemas/content";

const labels = {
  "editorial-narrative": "Editorial",
  "generated-fact": "Generated fact",
  "tested-scenario": "Tested scenario",
} as const;

export function ContentSection({ section }: { section: ContentSectionModel }) {
  return (
    <section data-provenance={section.provenance} id={section.id}>
      <div className="content-provenance" title={`Content provenance: ${labels[section.provenance]}`}>
        {labels[section.provenance]}
      </div>
      <h2>{section.title}</h2>
      {section.provenance === "editorial-narrative" && section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.provenance === "generated-fact" && <p><code>{section.fact}</code></p>}
      {section.provenance === "tested-scenario" && <p><code>{section.scenario}</code>{section.step ? ` · ${section.step}` : ""}</p>}
    </section>
  );
}
