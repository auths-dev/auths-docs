import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the Auths documentation landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Auths Documentation<\/title>/i);
  assert.match(html, /Authority for the exact thing/);
  assert.match(html, /Protect your first effect/);
  assert.match(html, /Rust/);
  assert.match(html, /TypeScript/);
  assert.match(html, /Python/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Starter Project/i);
});

test("renders the qualified technical quickstart with all language sources", async () => {
  const response = await render("/get-started/quickstarts/local-rest-effect");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Protect one REST effect locally/);
  assert.match(html, /cargo add auths-sdk/);
  assert.match(html, /npm install @auths-dev\/sdk/);
  assert.match(html, /python -m pip install auths/);
  assert.match(html, /Perform the permitted effect/);
  assert.match(html, /Try the prohibited variant/);
  assert.match(html, /Copy for LLM/);
  assert.match(html, /View as Markdown/);
  assert.match(html, /Collapse Get started navigation/);
});

test("renders the SDK reference with synchronized client examples", async () => {
  const response = await render("/reference/sdk");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /SDK Reference/);
  assert.match(html, /Open an Auths session/);
  assert.match(html, /Delegate narrower authority/);
  assert.match(html, /Execute through a closed gateway/);
  assert.match(html, /Resume without repeating the effect/);
  assert.match(html, /Verify the proof locally/);
  assert.match(html, /npm install @auths-dev\/sdk/);

  assert.equal((html.match(/Copy for LLM/g) ?? []).length, 1);
  assert.equal((html.match(/Copy section for LLM/g) ?? []).length, 5);
  assert.match(html, /\/reference\/sdk\/sections\/introduction\.md/);
  assert.match(html, /\/reference\/sdk\/sections\/create\.md/);
  assert.match(html, /\/reference\/sdk\/sections\/delegate\.md/);
  assert.match(html, /\/reference\/sdk\/sections\/execute\.md/);
  assert.match(html, /\/reference\/sdk\/sections\/resume\.md/);
  assert.match(html, /\/reference\/sdk\/sections\/verify\.md/);

  const markdown = await readFile(new URL("../public/reference/sdk/sections/introduction.md", import.meta.url), "utf8");
  assert.match(markdown, /cargo add auths-sdk/);
  assert.match(markdown, /npm install @auths-dev\/sdk/);
  assert.match(markdown, /python -m pip install auths/);
});

test("renders the Runtime API with the shared reference layout", async () => {
  const response = await render("/reference/runtime-api");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Runtime API Reference/);
  assert.match(html, /sdk-reference-shell/);
  assert.match(html, /sdk-copy-column/);
  assert.match(html, /sdk-code-column/);
  assert.match(html, /sdk-code-sticky/);
  assert.match(html, /Create authority/);
  assert.match(html, /Execute a sealed command/);
  assert.equal((html.match(/Copy for LLM/g) ?? []).length, 1);
  assert.equal((html.match(/Copy section for LLM/g) ?? []).length, 5);
  assert.match(html, /\/reference\/runtime-api\/sections\/health\.md/);
  assert.match(html, /\/reference\/runtime-api\/sections\/create-authority\.md/);
  assert.match(html, /\/reference\/runtime-api\/sections\/execute\.md/);
  assert.match(html, /\/reference\/runtime-api\/sections\/resume\.md/);
  assert.match(html, /\/reference\/runtime-api\/sections\/receipt-summary\.md/);
});

test("renders topic-local navigation and location context", async () => {
  const response = await render("/agents");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Agents navigation/);
  assert.match(html, /Agents navigation/);
  assert.match(html, /aria-label="Breadcrumb"/);
  assert.match(html, /href="\/agents\/how-auths-works"/);
});
