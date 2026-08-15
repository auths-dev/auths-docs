import Link from "next/link";
import type { ReactNode } from "react";
import { CodeGroup } from "../CodeGroup";
import { CodeWalkthrough } from "../code";
import { DocsTable } from "./DocsTable";
import { productRecipe, productSnapshot, publicApi, recipeLanguageStatus, recipeWalkthroughs, repositoryWalkthrough, stableCodes, type ProductLanguage } from "../../lib/product-snapshot";

export function ProductStatus() {
  return (
    <aside className="product-status" aria-label="Auths release status">
      <strong>Prelaunch · pre-audit</strong>
      <p>The public surface is still a repository preview. Pin the exact product revision before evaluating it, and do not treat the development composition as production durable.</p>
      <code>{productSnapshot.snapshot.sourceCommit.slice(0, 12)}</code>
    </aside>
  );
}

export function Recipe({ id, language }: { id: string; language?: ProductLanguage }) {
  const recipe = productRecipe(id);
  const candidates = [
    { language: "typescript" as const },
    { language: "python" as const },
  ].filter((snippet) => language === undefined || snippet.language === language);
  const blocked = candidates.map((snippet) => ({ language: snippet.language, ...recipeLanguageStatus(id, snippet.language) })).filter((status) => !status.runnable);
  return (
    <section className="product-recipe" data-recipe={recipe.id}>
      <header>
        <div>
          <p className="kicker">Product-owned executable recipe</p>
          <h3>{recipe.id}</h3>
        </div>
        <span>{blocked.length === candidates.length ? "Qualification blocked" : `Expected: ${recipe.expected}`}</span>
      </header>
      {blocked.map((status) => <aside className="product-warning" key={status.language}><strong>{status.language === "python" ? "Python" : "TypeScript"} source is not currently runnable</strong><p>{status.reason}</p></aside>)}
      <CodeWalkthrough walkthroughs={recipeWalkthroughs(id, language)} />
      <footer>
        <span>Product runner: <code>bindings/recipes/tools/run.mjs</code></span>
        <span>Source pinned to <code>{productSnapshot.snapshot.sourceCommit.slice(0, 12)}</code></span>
      </footer>
    </section>
  );
}

function ApiInventory({ language }: { language: ProductLanguage }) {
  const groups = new Map<string, ReturnType<typeof publicApi>[number][]>();
  for (const entry of publicApi(language)) groups.set(entry.entrypoint, [...(groups.get(entry.entrypoint) ?? []), entry]);
  return (
    <div className="generated-reference" data-language={language}>
      {[...groups.entries()].map(([entrypoint, entries]) => (
        <section id={entrypoint.replace(/[^a-z0-9]+/gi, "-")} key={entrypoint}>
          <header><h3>{entrypoint === "." ? "@auths-dev/sdk" : entrypoint}</h3><span>{entries.length} public symbols</span></header>
          <div className="symbol-grid">
            {entries.map((entry) => <code key={`${entry.entrypoint}:${entry.symbol}`}>{entry.symbol}<small>{entry.kind}</small></code>)}
          </div>
        </section>
      ))}
    </div>
  );
}

function SnapshotFacts({ title, facts }: { title: string; facts: readonly Readonly<{ label: string; value: ReactNode }>[] }) {
  return <section className="snapshot-facts"><header><strong>{title}</strong><code>{productSnapshot.snapshot.sourceCommit.slice(0, 12)}</code></header><dl>{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl></section>;
}

export function GeneratedReference({ language, kind, source, sources }: { language?: ProductLanguage; kind?: string; source?: string; sources?: string; groupBy?: string; include?: string; artifact?: string; show?: string }) {
  const inferredLanguage = language ?? (kind?.startsWith("python") || source?.includes("/python/") ? "python" : "typescript");
  if (kind === "typescript-sdk-symbols" || kind === "python-sdk-symbols") return <ApiInventory language={inferredLanguage} />;
  if (kind === "executed-recipe") {
    const id = source?.split("/").at(-1)?.replace(/\.(?:ts|py)$/, "").replaceAll("_", "-");
    return id ? <Recipe id={id} language={inferredLanguage} /> : <ProjectionPending kind={kind} sources={source} />;
  }
  if (kind === "qualified-profile-status") {
    return <SnapshotFacts title="Pinned public topology" facts={[
      { label: "Qualified profiles", value: productSnapshot.topology.qualifiedProfiles.join(" · ") },
      { label: "Public extension contracts", value: productSnapshot.topology.frameworkContracts.join(" · ") },
      { label: "Artifact revision", value: <code>{productSnapshot.snapshot.sourceCommit}</code> },
    ]} />;
  }
  if (kind === "typescript-runtime-and-publication-status") {
    return <SnapshotFacts title="TypeScript runtime contract" facts={[
      { label: "Package", value: `${productSnapshot.typescriptRuntime.package} ${productSnapshot.typescriptRuntime.sdkVersion}` },
      { label: "Public entry points", value: productSnapshot.typescriptRuntime.requiredSubpaths.join(" · ") },
      { label: "Qualified profiles", value: productSnapshot.topology.qualifiedProfiles.join(" · ") },
      { label: "Publication", value: "Repository candidate; registry promotion is not asserted by this snapshot" },
    ]} />;
  }
  if (kind === "python-runtime-and-distribution-status") {
    return <SnapshotFacts title="Python runtime contract" facts={[
      { label: "Package", value: `${productSnapshot.pythonRuntime.package.name} ${productSnapshot.pythonRuntime.package.version} · ${productSnapshot.pythonRuntime.package.wheelAbi}` },
      { label: "Runtime", value: JSON.stringify(productSnapshot.pythonRuntime.runtime) },
      { label: "Public modules", value: productSnapshot.pythonRuntime.modules.join(" · ") },
      { label: "Distribution", value: JSON.stringify(productSnapshot.pythonRuntime.distribution) },
    ]} />;
  }
  if (kind === "product-results-and-errors") {
    return <DocsTable aria-label="Product result and error responses"><thead><tr><th scope="col">Code</th><th scope="col">Family</th><th scope="col">Effect</th><th scope="col">Response</th></tr></thead><tbody>{productSnapshot.errorRegistry.definitions.map((entry) => <tr key={entry.code}><td><code>{entry.code}</code></td><td>{entry.family}</td><td>{entry.outcomes.map((outcome) => outcome.effect).join(" · ")}</td><td>{entry.recommendedAction}</td></tr>)}</tbody></DocsTable>;
  }
  if (kind === "canonical-fixture-inventory" || kind === "conformance-status") {
    return <SnapshotFacts title="Pinned conformance evidence" facts={[
      { label: "Canonical fixtures", value: productSnapshot.fixtureManifest.fixtures.length },
      { label: "Adversarial mutations", value: productSnapshot.mutationManifest.mutations.length },
      { label: "Formal outcomes", value: productSnapshot.formalManifest.outcomes.length },
      { label: "Formal theorems", value: productSnapshot.formalManifest.theorems.length },
    ]} />;
  }
  if (kind === "independent-implementation-inventory") {
    return <SnapshotFacts title="Cross-language journey evidence" facts={[
      { label: "TypeScript public symbols", value: productSnapshot.journeyMatrix.experience.baseline.typescriptPublicSymbols },
      { label: "Python public symbols", value: productSnapshot.journeyMatrix.experience.baseline.pythonPublicSymbols },
      { label: "Maintained paired recipes", value: productSnapshot.journeyMatrix.experience.baseline.maintainedTypescriptRecipes },
      { label: "Semantic owner", value: productSnapshot.journeyMatrix.semanticOwner },
    ]} />;
  }
  if (kind === "verifier-limits") return <MarkdownTables source={section(productSnapshot.protocolSource, "Default and hard limits")} only={new Set(["Default and hard limits"])} />;
  if (kind === "registry-inventory") return <MarkdownTables source={productSnapshot.registrySource} />;
  if (kind === "domain-separated-identifiers") return <DomainSeparationReference />;
  if (kind === "assurance-claims-and-implications") return <AssuranceClaims />;
  if (kind === "principal-adapter-matrix") return <MarkdownTables source={productSnapshot.registrySource} only={new Set(["Principal methods", "Signature suites", "Status methods"])} />;
  if (kind === "compiled-rust-example") return <RepositoryExample path={source ?? "demos/offline-verification"} />;
  return <ProjectionPending kind={kind ?? "product reference"} sources={sources ?? source} />;
}

type MarkdownTable = Readonly<{ heading: string; headers: readonly string[]; rows: readonly (readonly string[])[] }>;

function section(source: string, heading: string): string {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return source.match(new RegExp(`^## ${escaped}\\s*$([\\s\\S]*?)(?=^## |$)`, "m"))?.[0] ?? "";
}

function markdownTables(source: string): readonly MarkdownTable[] {
  const lines = source.split("\n");
  let heading = "Reference";
  const result: MarkdownTable[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const nextHeading = lines[index].match(/^##\s+(.+)$/)?.[1];
    if (nextHeading) {
      heading = nextHeading;
      continue;
    }
    if (!lines[index].startsWith("|") || !lines[index + 1]?.match(/^\|(?:\s*:?-+:?\s*\|)+$/)) continue;
    const cells = (line: string) => line.split("|").slice(1, -1).map((cell) => cell.trim().replaceAll("`", ""));
    const headers = cells(lines[index]);
    const rows: string[][] = [];
    index += 2;
    while (index < lines.length && lines[index].startsWith("|")) {
      rows.push(cells(lines[index]));
      index += 1;
    }
    result.push(Object.freeze({ heading, headers: Object.freeze(headers), rows: Object.freeze(rows.map((row) => Object.freeze(row))) }));
  }
  return Object.freeze(result);
}

function MarkdownTables({ source, only }: { source: string; only?: ReadonlySet<string> }) {
  const tables = markdownTables(source).filter((table) => only === undefined || only.has(table.heading));
  return <div className="generated-reference">{tables.map((table) => <section key={table.heading}><header><h3>{table.heading}</h3><span>{table.rows.length} entries</span></header><DocsTable aria-label={table.heading}><thead><tr>{table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{table.rows.map((row) => <tr key={row.join(":")}>{row.map((cell, index) => <td key={`${table.headers[index]}:${cell}`}>{cell}</td>)}</tr>)}</tbody></DocsTable></section>)}</div>;
}

function DomainSeparationReference() {
  const codeBlocks = [...productSnapshot.domainSeparationSource.matchAll(/```text\n([\s\S]*?)```/g)].map((match) => match[1].trim());
  return <div className="generated-reference"><section><header><h3>Signing and identifier preimages</h3><span>Pinned V1 raw reference bytes</span></header>{codeBlocks.map((code, index) => <pre data-code-purpose="raw-reference" key={code}><code>{code}</code><small>{index === 0 ? "Signed object preimage" : "Content identifier preimage"}</small></pre>)}</section><MarkdownTables source={productSnapshot.domainSeparationSource} /></div>;
}

function ProjectionPending({ kind, sources }: { kind: string; sources?: string }) {
  return <aside className="projection-pending"><strong>{kind.replaceAll("-", " ")}</strong><p>This reference stays source-linked until the product bundle emits a typed projection for it. The page does not substitute a hand-maintained inventory.</p>{sources && <code>{sources}</code>}<small>Pinned product revision: {productSnapshot.snapshot.sourceCommit.slice(0, 12)}</small></aside>;
}

export function RuntimeEndpoints() {
  return (
    <DocsTable aria-label="Runtime endpoints">
        <thead><tr><th scope="col">Method</th><th scope="col">Path</th><th scope="col">Maximum body</th><th scope="col">Outcomes</th></tr></thead>
        <tbody>{productSnapshot.runtimeFacts.endpoints.map((endpoint) => (
          <tr key={endpoint.id}>
            <td><code>{endpoint.method}</code></td>
            <td><code>{endpoint.path}</code></td>
            <td>{endpoint.maxBodyBytes === 0 ? "none" : `${endpoint.maxBodyBytes.toLocaleString()} B`}</td>
            <td>{endpoint.outcomes.join(" · ")}</td>
          </tr>
        ))}</tbody>
    </DocsTable>
  );
}

export function StableCodeTable({ decision, includeReserved = true }: { decision?: "authorized" | "denied" | "indeterminate" | "runtime" | "reserved"; includeReserved?: boolean; source?: string; modelSource?: string }) {
  const codes = stableCodes().filter((code) => (decision === undefined || code.decision === decision) && (includeReserved || code.decision !== "reserved"));
  return (
    <DocsTable aria-label="Stable result codes">
        <thead><tr><th scope="col">Code</th><th scope="col">Class</th><th scope="col">Stage</th><th scope="col">Meaning</th></tr></thead>
        <tbody>{codes.map((item) => (
          <tr key={item.code}>
            <td><code>{item.code}</code></td><td>{item.decision}</td><td>{item.stage ?? "—"}</td><td>{item.meaning}</td>
          </tr>
        ))}</tbody>
    </DocsTable>
  );
}

export function AssuranceClaims() {
  return (
    <div className="assurance-claims">
      {productSnapshot.contract.claims.map((claim) => (
        <article key={claim.id}>
          <header><strong>{claim.statement}</strong><span>{claim.status}</span></header>
          <p>{claim.scope}</p>
          <p><b>Limitation:</b> {claim.limitation}</p>
          <code>{claim.reproduction.join("\n")}</code>
        </article>
      ))}
    </div>
  );
}

const demoDescriptions = new Map<string, string>([
  ["demos/cross-company-incident-response", "Two organizations approve and execute one exact recovery plan."],
  ["demos/github-issue", "An agent changes one issue through a closed provider gateway."],
  ["demos/kubernetes-rollout", "A rollout is bound to an exact object mutation and resource version."],
  ["demos/opentofu-plan", "A saved infrastructure plan is authorized without exposing arbitrary provider commands."],
  ["demos/postgresql-data-change", "A bounded row mutation preserves transaction and before-state constraints."],
  ["demos/offline-verification", "Proof and action bytes are checked without network or execution authority."],
]);

function demoTitle(source: string): string {
  return source.split("/").at(-1)?.split("-").map((part) => part === "mcp" ? "MCP" : part.charAt(0).toUpperCase() + part.slice(1)).join(" ") ?? source;
}

export function DemoGallery({ sources, maturity = "Repository example", question = "Inspect the maintained example" }: { sources?: readonly string[]; maturity?: string; question?: string }) {
  const base = `https://github.com/auths-dev/auths-proof/tree/${productSnapshot.snapshot.sourceCommit}/`;
  const items = sources ?? [];
  return <div className="demo-gallery"><article><span>{maturity}</span><h3>{question}</h3><p>{items.length === 1 ? demoDescriptions.get(items[0]) ?? `Inspect the maintained source at ${items[0]}.` : `${items.length} maintained sources work together to answer this question; inspect each boundary rather than treating support code as a separate product journey.`}</p><ul>{items.map((source) => <li key={source}><a href={`${base}${source}`} rel="noreferrer" target="_blank">{demoTitle(source)} ↗</a></li>)}</ul></article></div>;
}

export function RepositoryExample({ path }: { path: string }) {
  if (path === "demos/offline-verification") {
    return (
      <section className="product-recipe" data-example={path}>
        <header>
          <div><p className="kicker">Pinned external-consumer example</p><h3>Offline Rust verification</h3></div>
          <span>Source-backed · no output synthesized</span>
        </header>
        <CodeWalkthrough walkthroughs={[repositoryWalkthrough(path)]} />
        <CodeGroup
          filename="Run locally"
          isBash
          snippets={[{ label: "Rust", language: "rust", code: "# Run the pinned workspace example\ncargo run -p auths-proof-offline-example" }]}
        />
        <footer>
          <SourceLink path="demos/offline-verification/src/main.rs">View maintained source</SourceLink>
          <span>Source pinned to <code>{productSnapshot.snapshot.sourceCommit.slice(0, 12)}</code></span>
        </footer>
      </section>
    );
  }
  return <DemoGallery question={demoTitle(path)} sources={[path]} maturity="Maintained external-consumer example" />;
}

export function SourceLink({ path, children }: { path: string; children?: ReactNode }) {
  return <a href={`https://github.com/auths-dev/auths-proof/blob/${productSnapshot.snapshot.sourceCommit}/${path}`} rel="noreferrer" target="_blank">{children ?? path} ↗</a>;
}

export function NextSteps({ children }: { children: ReactNode }) {
  return <div className="next-steps"><strong>Continue</strong>{children}</div>;
}

export function OutcomeBoundary() {
  return (
    <div className="outcome-boundary">
      <div><strong>Denied</strong><span>Provider was not reached</span></div>
      <div><strong>Indeterminate</strong><span>Required trustworthy facts were unavailable</span></div>
      <div><strong>Recoverable</strong><span>Resume only through the original execution reference</span></div>
      <div><strong>Provider unknown</strong><span>Reconcile; never blindly retry</span></div>
    </div>
  );
}

export { Link };
