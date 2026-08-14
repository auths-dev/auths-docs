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

test("renders the MDX technical guide with all language sources", async () => {
  const response = await render("/guides/protect-rest-effect");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Protect one exact REST effect/);
  assert.match(html, /cargo add auths-sdk/);
  assert.match(html, /npm install @auths-dev\/sdk/);
  assert.match(html, /python -m pip install auths/);
  assert.match(html, /Outcome unknown/);
  assert.match(html, /One semantic core/);
  assert.match(html, /Copy for LLM/);
  assert.match(html, /View as Markdown/);
  assert.match(html, /Collapse documentation navigation/);
});

test("renders the API reference with synchronized client examples", async () => {
  const response = await render("/api");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /API Reference/);
  assert.match(html, /Client Libraries/);
  assert.match(html, /Create exact authority/);
  assert.match(html, /Delegate narrower authority/);
  assert.match(html, /Execute through a closed gateway/);
  assert.match(html, /Verify the proof locally/);
  assert.match(html, /npm install @auths-dev\/sdk/);

  const markdown = await readFile(new URL("../public/api.md", import.meta.url), "utf8");
  assert.match(markdown, /cargo add auths-sdk/);
  assert.match(markdown, /npm install @auths-dev\/sdk/);
  assert.match(markdown, /python -m pip install auths/);
});
