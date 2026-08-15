import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const navigation = JSON.parse(await readFile(new URL("../content-v2/navigation.json", import.meta.url), "utf8"));
const codeWalkthroughs = JSON.parse(await readFile(new URL("../content-v2/code-walkthroughs.json", import.meta.url), "utf8"));
const registeredRoutes = navigation.sections.flatMap((section) => section.groups.flatMap((group) => group.pages.map((page) => page.path)));

let workerPromise;

async function render(pathname = "/") {
  workerPromise ??= import(new URL(`../dist/server/index.js?test=${process.pid}-${Date.now()}`, import.meta.url)).then(({ default: worker }) => worker);
  const worker = await workerPromise;
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the honest Auths landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Give software authority for one exact action/);
  assert.match(html, /Prelaunch/);
  assert.match(html, /Pre-audit/);
  assert.match(html, /Development adapters use ephemeral custody and in-memory state/);
  assert.doesNotMatch(html, /live authority|verified production/i);
});

test("every registered page renders through the shared documentation shell", async () => {
  for (const route of registeredRoutes) {
    const response = await render(route);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.match(html, /class="topic-navigation/, route);
    assert.match(html, /aria-label="Breadcrumb"/, route);
    assert.match(html, /aria-current="page"/, route);
    assert.match(html, /Copy for LLM/, route);
    assert.match(html, new RegExp(`href="${route}\\.md"`), route);
  }
});

test("quickstarts show pinned product recipes and qualification status", async () => {
  const typescript = await (await render("/start/typescript")).text();
  assert.match(typescript, /development\.createAuths/);
  assert.match(typescript, /03-execute-exact-action/);
  assert.match(typescript, /Product-owned executable recipe/);

  const python = await (await render("/start/python")).text();
  assert.match(python, /Qualification blocked/);
  assert.match(python, /verify_receipt/);
  assert.match(python, /not currently runnable/);
});

test("decision reference renders the normative stable code taxonomy", async () => {
  const response = await render("/reference/decisions-errors");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /action-body-mismatch/);
  assert.match(html, /provider outcome unknown/i);
  assert.match(html, /Indeterminate/);
});

test("product code is rendered as explained, bounded steps in HTML and Markdown", async () => {
  const html = await (await render("/guides/approvals-and-ordered-plans")).text();
  assert.match(html, /SDK language/);
  assert.match(html, /data-code-purpose="tutorial-step"/);
  for (const block of html.matchAll(/<pre\b[^>]*data-code-purpose="tutorial-step"[^>]*>([\s\S]*?)<\/pre>/g)) {
    assert.match(block[0], /data-code-explained="true"/);
    assert.ok([...block[1].matchAll(/code-block-line/g)].length <= 20);
  }

  const recipeRoutes = {
    "01-authenticate-identity": "guides/authenticate-identity.md",
    "02-verify-authority": "guides/verify-authority.md",
    "03-execute-exact-action": "guides/execute-exact-action.md",
    "04-delegate-to-agent": "guides/delegate-agent.md",
    "05-cross-organization-plan": "guides/approvals-and-ordered-plans.md",
  };
  for (const [recipe, destination] of Object.entries(recipeRoutes)) {
    const markdown = await readFile(new URL(`../public/${destination}`, import.meta.url), "utf8");
    for (const steps of Object.values(codeWalkthroughs.recipes[recipe])) {
      for (const step of steps) {
        assert.match(markdown, new RegExp(`#### Step \\d+: ${escapeRegExp(step.title)}`));
        assert.ok(markdown.includes(step.description));
        const sourceRange = step.startLine === step.endLine ? `${step.startLine}` : `${step.startLine}–${step.endLine}`;
        assert.ok(markdown.includes(`Pinned source lines ${sourceRange}; no output is synthesized`));
      }
    }
  }
  const rustMarkdown = await readFile(new URL("../public/start/rust-offline-verification.md", import.meta.url), "utf8");
  for (const step of codeWalkthroughs.repositoryExamples["demos/offline-verification"].rust) {
    assert.match(rustMarkdown, new RegExp(`#### Step \\d+: ${escapeRegExp(step.title)}`));
    assert.ok(rustMarkdown.includes(step.description));
  }
});

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
