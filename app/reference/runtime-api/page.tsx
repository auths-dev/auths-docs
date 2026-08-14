import type { Metadata } from "next";
import { CodeBlock } from "../../components/code";
import { PageActions } from "../../components/PageActions";
import { SiteHeader } from "../../components/SiteHeader";
import { runtimeEndpoints } from "../../lib/runtime-reference";

export const metadata: Metadata = {
  title: "Runtime API Reference",
  description: "The HTTPS contract for the Auths production runtime.",
};

export default function RuntimeApiReferencePage() {
  return (
    <div className="site-frame runtime-reference-site">
      <SiteHeader compact />
      <div className="runtime-reference-shell">
        <aside className="runtime-reference-nav" aria-label="Runtime API navigation">
          <strong>Runtime API</strong><p>ENDPOINTS</p>
          {runtimeEndpoints.map((endpoint) => <a href={`#${endpoint.id}`} key={endpoint.id}><span>{endpoint.method}</span>{endpoint.title}</a>)}
        </aside>
        <main className="runtime-reference-main">
          <header className="runtime-reference-intro">
            <p className="sdk-version">HTTPS RUNTIME · V1</p>
            <h1>Runtime API Reference</h1>
            <p>The wire-level service contract. For in-process Rust, TypeScript, and Python libraries, use the <a href="/reference/sdk">SDK reference</a>.</p>
            <PageActions source="/reference/runtime-api.md" />
          </header>
          {runtimeEndpoints.map((endpoint) => (
            <section className="runtime-endpoint" id={endpoint.id} key={endpoint.id}>
              <div className="runtime-endpoint-copy">
                <div className="runtime-method"><span>{endpoint.method}</span><code>{endpoint.path}</code></div>
                <h2>{endpoint.title}</h2><p>{endpoint.description}</p>
                <dl><div><dt>Maximum body</dt><dd>{endpoint.maxBodyBytes === 0 ? "None" : `${endpoint.maxBodyBytes.toLocaleString()} bytes`}</dd></div><div><dt>Outcomes</dt><dd>{endpoint.outcomes.join(" · ")}</dd></div></dl>
                <PageActions source={`/reference/runtime-api.md#${endpoint.id}`} />
              </div>
              <div className="runtime-endpoint-code"><CodeBlock code={endpoint.curl} isBash label={endpoint.method} language="typescript" /></div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
