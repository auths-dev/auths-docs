"use client";

import Link from "next/link";
import { runtimeEndpoints } from "../lib/runtime-reference";
import { PageActions } from "./PageActions";
import { ReferenceShell, type ReferenceNavGroup } from "./ReferenceShell";
import { SectionActions } from "./SectionActions";
import { CodeBlockWithResult } from "./code";

const groups: readonly ReferenceNavGroup[] = [
  {
    label: "OVERVIEW",
    items: [{ id: "introduction", label: "Introduction" }],
  },
  {
    label: "ENDPOINTS",
    items: runtimeEndpoints.map((endpoint) => ({
      id: endpoint.slug,
      label: endpoint.title,
      prefix: endpoint.method,
    })),
  },
];

export function RuntimeReference() {
  return (
    <ReferenceShell filterLabel="Find an endpoint" groups={groups} title="Runtime API">
      <section className="sdk-reference-section sdk-introduction" id="introduction" data-reference-section>
        <div className="sdk-copy-column">
          <p className="sdk-version">HTTPS RUNTIME · V1</p>
          <h1>Runtime API Reference</h1>
          <p className="sdk-lede">
            The wire-level service contract. For in-process Rust, TypeScript, and Python libraries, use the <Link href="/reference/sdk">SDK reference</Link>.
          </p>
          <PageActions source="/reference/runtime-api.md" />
          <div className="sdk-note">
            <strong>One runtime boundary</strong>
            <p>HTTP carries bounded requests and outcomes. Successful transport never becomes authorization.</p>
          </div>
        </div>
        <div className="sdk-code-column">
          <div className="sdk-code-sticky runtime-contract-note">
            <p className="sdk-code-eyebrow">HTTPS CONTRACT</p>
            <p>Every mutating endpoint parses bounded input, preserves closed outcomes, and keeps provider credentials behind the runtime gateway.</p>
          </div>
        </div>
      </section>

      {runtimeEndpoints.map((endpoint) => (
        <section className="sdk-reference-section" id={endpoint.slug} data-reference-section key={endpoint.id}>
          <div className="sdk-copy-column">
            <div className="sdk-operation runtime-operation"><span>{endpoint.method}</span><code>{endpoint.path}</code></div>
            <h2>{endpoint.title}</h2>
            <p>{endpoint.description}</p>
            <SectionActions source={`/reference/runtime-api/sections/${endpoint.slug}.md`} title={endpoint.title} />
            <dl className="runtime-endpoint-metadata">
              <div><dt>Stable identity</dt><dd>{endpoint.id}</dd></div>
              <div><dt>Maximum body</dt><dd>{endpoint.maxBodyBytes === 0 ? "None" : `${endpoint.maxBodyBytes.toLocaleString()} bytes`}</dd></div>
              <div><dt>Outcomes</dt><dd>{endpoint.outcomes.join(" · ")}</dd></div>
            </dl>
          </div>
          <div className="sdk-code-column">
            <div className="sdk-code-sticky">
              <CodeBlockWithResult
                className="sdk-code-example"
                code={endpoint.curl}
                isBash
                label={`${endpoint.method} ${endpoint.path}`}
                language="typescript"
                result={endpoint.response}
                resultLanguage="json"
              />
            </div>
          </div>
        </section>
      ))}
    </ReferenceShell>
  );
}
