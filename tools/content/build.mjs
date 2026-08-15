import { createHash } from "node:crypto";
import { access, mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assertRouteOwnership } from "./route-ownership.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const contentDirectory = path.join(root, "content-v2");
const navigationPath = path.join(contentDirectory, "navigation.json");
const codeWalkthroughsPath = path.join(contentDirectory, "code-walkthroughs.json");
const snapshotDirectory = path.join(root, "product-snapshot");
const publicDirectory = path.join(root, "public");
const ownershipPath = path.join(publicDirectory, ".auths-docs-generated.json");
const canonicalOrigin = "https://docs.auths.dev";

await assertRouteOwnership(root);
const navigation = await readJson(navigationPath);
const product = await loadProductSnapshot();
const home = await loadHome(navigation);
const contentPages = await loadPages(navigation, home.path);
for (const page of contentPages) {
  page.markdown = await projectMdx(page.body, page.source, product);
  validateProjectedHeading(page);
}
home.markdown = projectHome(home.content, product);
const pages = [home, ...contentPages];
const generatedFiles = [
  ...pages.map((page) => publicRelative(markdownDestination(page.path))),
  ".auths-docs-generated.json",
  ".well-known/auths-docs.json",
  "llms-full.txt",
  "llms.txt",
  "reference-manifest.json",
  "robots.txt",
  "search-index.json",
  "sitemap.xml",
].sort();
await cleanStaleGeneratedFiles(generatedFiles);

for (const page of pages) {
  const destination = markdownDestination(page.path);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, ensureNewline(page.markdown));
}

await writeFile(path.join(publicDirectory, "search-index.json"), json({
  schema: "auths.docs.search-index/2",
  sourceCommit: product.snapshot.sourceCommit,
  docsContractSourceCommit: product.bundleManifest.sourceCommit,
  contractDigest: product.snapshot.contractDigest,
  pages: pages.map((page) => ({
    path: page.path,
    title: page.frontmatter.title,
    description: page.frontmatter.description,
    section: page.section.id,
    group: page.group.label,
    content: plainText(page.markdown),
  })),
}));

await writeFile(path.join(publicDirectory, "llms.txt"), ensureNewline([
  "# Auths documentation",
  "",
  "> Prelaunch, pre-audit documentation generated from editorial MDX and a pinned Auths product snapshot.",
  "",
  `Product source: ${product.snapshot.sourceCommit}`,
  `Documentation contract source: ${product.bundleManifest.sourceCommit}`,
  "",
  `- [${home.frontmatter.title}](${markdownUrl(home.path)}) — ${home.frontmatter.description}`,
  "",
  ...navigation.sections.flatMap((section) => [
    `## ${section.title}`,
    "",
    ...contentPages
      .filter((page) => page.section.id === section.id)
      .map((page) => `- [${page.frontmatter.title}](${markdownUrl(page.path)}) — ${page.frontmatter.description}`),
    "",
  ]),
].join("\n")));

await writeFile(path.join(publicDirectory, "llms-full.txt"), ensureNewline([
  "# Auths documentation — complete Markdown",
  "",
  `Product source: ${product.snapshot.sourceCommit}`,
  `Documentation contract source: ${product.bundleManifest.sourceCommit}`,
  "",
  ...pages.flatMap((page) => [
    `<!-- route: ${page.path}; source: ${page.source}; section: ${page.section.id} -->`,
    page.markdown.trim(),
    "",
    "---",
    "",
  ]),
].join("\n")));

await writeFile(path.join(publicDirectory, "sitemap.xml"), ensureNewline([
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((page) => `  <url><loc>${escapeXml(`${canonicalOrigin}${page.path}`)}</loc></url>`),
  "</urlset>",
].join("\n")));

const referenceManifest = {
  schema: "auths.docs.reference-manifest/1",
  sourceCommit: product.snapshot.sourceCommit,
  docsContractSourceCommit: product.bundleManifest.sourceCommit,
  contractDigest: product.snapshot.contractDigest,
  pages: pages.map((page) => ({
    id: pageId(page.path),
    url: page.path,
    markdown: markdownUrl(page.path),
    title: page.frontmatter.title,
    description: page.frontmatter.description,
    section: page.section.id,
    source: page.source,
  })),
};
await writeFile(path.join(publicDirectory, "reference-manifest.json"), json(referenceManifest));

await mkdir(path.join(publicDirectory, ".well-known"), { recursive: true });
await writeFile(path.join(publicDirectory, ".well-known", "auths-docs.json"), json({
  schema: "auths.docs.discovery/1",
  sourceCommit: product.snapshot.sourceCommit,
  docsContractSourceCommit: product.bundleManifest.sourceCommit,
  contractDigest: product.snapshot.contractDigest,
  canonicalBase: canonicalOrigin,
  manifest: "/reference-manifest.json",
  search: "/search-index.json",
  markdown: "/<route>.md",
  markdownIndex: "/llms.txt",
  fullMarkdown: "/llms-full.txt",
  sitemap: "/sitemap.xml",
}));

await writeFile(path.join(publicDirectory, "robots.txt"), ensureNewline([
  "User-agent: *",
  "Allow: /",
  "",
  `Sitemap: ${canonicalOrigin}/sitemap.xml`,
].join("\n")));

await writeFile(ownershipPath, json({
  schema: "auths.docs.generated-files/1",
  generator: "tools/content/build.mjs",
  sourceCommit: product.snapshot.sourceCommit,
  docsContractSourceCommit: product.bundleManifest.sourceCommit,
  contractDigest: product.snapshot.contractDigest,
  files: generatedFiles,
}));

console.log(`Projected ${pages.length} Auths documentation pages from ${product.snapshot.sourceCommit}`);

async function loadHome(registry) {
  assertObject(registry, "navigation registry");
  assertObject(registry.home, "homepage registry entry");
  const route = validateRoute(registry.home.path, "homepage route");
  if (route !== "/") fail("homepage route must be /");
  if (registry.home.source !== "home.json") fail("homepage source must be home.json");
  const content = await readJson(path.join(contentDirectory, registry.home.source));
  validateHomeContent(content);
  return {
    path: route,
    source: registry.home.source,
    frontmatter: { title: content.title, description: content.description, status: "prelaunch" },
    section: { id: "home", title: "Home", path: route },
    group: { label: "Home" },
    content,
  };
}

async function loadPages(registry, homepagePath) {
  assertObject(registry, "navigation registry");
  if (!Array.isArray(registry.sections) || registry.sections.length === 0) {
    fail("navigation registry must contain non-empty sections");
  }

  const discovered = new Set((await findMdxFiles(contentDirectory)).map((file) => path.resolve(file)));
  const registeredSources = new Set();
  const registeredRoutes = new Set([homepagePath]);
  const sectionIds = new Set();
  const sectionPaths = new Set();
  const result = [];

  for (const section of registry.sections) {
    assertObject(section, "navigation section");
    assertString(section.id, "section id");
    assertString(section.title, `section ${section.id} title`);
    if (section.navigation !== "primary" && section.navigation !== "utility") fail(`unsupported navigation placement in ${section.id}`);
    const sectionPath = validateRoute(section.path, `section ${section.id} path`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(section.id)) fail(`invalid section id: ${section.id}`);
    if (sectionIds.has(section.id)) fail(`duplicate section id: ${section.id}`);
    if (sectionPaths.has(sectionPath)) fail(`duplicate section path: ${sectionPath}`);
    sectionIds.add(section.id);
    sectionPaths.add(sectionPath);
    if (!Array.isArray(section.groups) || section.groups.length === 0) fail(`section ${section.id} has no groups`);

    const groupLabels = new Set();
    let containsLanding = false;
    for (const group of section.groups) {
      assertObject(group, `group in section ${section.id}`);
      assertString(group.label, `group label in section ${section.id}`);
      if (groupLabels.has(group.label)) fail(`duplicate group label in ${section.id}: ${group.label}`);
      groupLabels.add(group.label);
      if (!Array.isArray(group.pages) || group.pages.length === 0) fail(`group ${group.label} has no pages`);

      for (const entry of group.pages) {
        assertObject(entry, `page in ${section.id}/${group.label}`);
        const route = validateRoute(entry.path, `route in ${section.id}/${group.label}`);
        const source = validateSource(entry.source);
        if (route === sectionPath) containsLanding = true;
        if (sectionPath !== "/" && route !== sectionPath && !route.startsWith(`${sectionPath}/`)) {
          fail(`route ${route} is outside section ${sectionPath}`);
        }
        if (registeredRoutes.has(route)) fail(`duplicate route: ${route}`);
        registeredRoutes.add(route);

        const absoluteSource = path.resolve(contentDirectory, source);
        if (!isWithin(contentDirectory, absoluteSource)) fail(`source escapes content root: ${source}`);
        if (!(await exists(absoluteSource))) fail(`registered source does not exist: ${source}`);
        if (registeredSources.has(absoluteSource)) fail(`source is registered more than once: ${source}`);
        registeredSources.add(absoluteSource);

        const parsed = parseFrontmatter(await readFile(absoluteSource, "utf8"), source);
        validateFrontmatter(parsed.frontmatter, source);
        validateBody(parsed.body, source);
        result.push({
          path: route,
          source,
          absoluteSource,
          frontmatter: parsed.frontmatter,
          body: parsed.body,
          section: { id: section.id, title: section.title, path: sectionPath },
          group: { label: group.label },
        });
      }
    }
    if (!containsLanding) fail(`section ${section.id} does not register its landing route ${sectionPath}`);
  }

  const missing = [...discovered].filter((file) => !registeredSources.has(file));
  const unknown = [...registeredSources].filter((file) => !discovered.has(file));
  if (missing.length > 0 || unknown.length > 0) {
    fail([
      "navigation and MDX sources do not have one-to-one coverage",
      ...missing.map((file) => `unregistered: ${relative(file)}`),
      ...unknown.map((file) => `not discovered: ${relative(file)}`),
    ].join("\n"));
  }
  return result;
}

function validateHomeContent(content) {
  assertObject(content, "homepage content");
  if (content.schema !== "auths.docs.home/1") fail("unsupported homepage content schema");
  for (const [label, value] of [
    ["homepage title", content.title],
    ["homepage description", content.description],
    ["homepage hero kicker", content.hero?.kicker],
    ["homepage hero title", content.hero?.title],
    ["homepage hero description", content.hero?.description],
    ["homepage hero caveat", content.hero?.caveat],
    ["homepage non-authorization title", content.nonAuthorization?.title],
    ["homepage outcomes title", content.outcomes?.title],
    ["homepage separation title", content.separation?.title],
    ["homepage recipe id", content.recipe?.id],
    ["homepage disclosure title", content.disclosure?.title],
  ]) assertString(value, label);
  for (const [label, value] of [
    ["homepage status", content.status],
    ["homepage actions", content.hero?.actions],
    ["homepage non-authorization items", content.nonAuthorization?.items],
    ["homepage outcomes", content.outcomes?.items],
    ["homepage separation planes", content.separation?.planes],
    ["homepage disclosure items", content.disclosure?.items],
  ]) if (!Array.isArray(value) || value.length === 0) fail(`${label} must be a non-empty array`);
  for (const action of content.hero.actions) {
    assertString(action.label, "homepage action label");
    validateRoute(action.href, "homepage action route");
    if (action.kind !== "primary" && action.kind !== "quiet") fail(`unsupported homepage action kind: ${action.kind}`);
  }
  for (const collection of [content.outcomes.items, content.disclosure.items]) {
    for (const item of collection) validateRoute(item.href, "homepage destination");
  }
}

function projectHome(content, product) {
  return [
    `# ${content.hero.title}`,
    "",
    content.hero.description,
    "",
    `> **${content.status.join(" · ")}**`,
    ">",
    `> ${content.hero.caveat}`,
    "",
    `## ${content.outcomes.title}`,
    "",
    content.outcomes.description,
    "",
    ...content.outcomes.items.flatMap((item) => [
      `### ${item.label}: ${item.title}`,
      "",
      item.description,
      "",
      `[Open path](${item.href})`,
      "",
    ]),
    "## Identity is not authority",
    "",
    `${content.nonAuthorization.title} ${content.nonAuthorization.items.join(", ")}.`,
    "",
    `### ${content.separation.title}`,
    "",
    ...content.separation.planes.map((plane) => `- **${plane.title}:** ${plane.description}`),
    "",
    content.separation.rule,
    "",
    `## ${content.recipe.title}`,
    "",
    content.recipe.description,
    "",
    renderRecipe({ id: content.recipe.id }, product),
    "",
    `## ${content.disclosure.title}`,
    "",
    ...content.disclosure.items.map((item) => `- [${item.label}](${item.href}) — ${item.description}`),
  ].join("\n").trim();
}

async function loadProductSnapshot() {
  const snapshot = await readJson(path.join(snapshotDirectory, "snapshot.json"));
  const bundleManifest = await readJson(path.join(snapshotDirectory, "bundle", "manifest.json"));
  const recipeManifest = await readJson(path.join(snapshotDirectory, "recipes", "manifest.json"));
  const codeWalkthroughs = await readJson(codeWalkthroughsPath);
  assertObject(snapshot, "product snapshot");
  if (snapshot.schema !== "auths.docs.product-snapshot/1") fail("unsupported product snapshot schema");
  if (!/^[a-f0-9]{40}$/.test(snapshot.sourceCommit ?? "")) fail("product snapshot source commit is invalid");
  if (snapshot.docsContractSourceCommit !== undefined && !/^[a-f0-9]{40}$/.test(snapshot.docsContractSourceCommit)) {
    fail("documentation contract source commit is invalid");
  }
  if (!/^[a-f0-9]{64}$/.test(snapshot.contractDigest ?? "")) fail("product snapshot contract digest is invalid");
  if (bundleManifest.schema !== "auths.docs.bundle/1") fail("unsupported documentation bundle schema");
  if (bundleManifest.sourceCommit !== (snapshot.docsContractSourceCommit ?? snapshot.sourceCommit)) {
    fail("bundle source commit does not match the snapshot documentation-contract source");
  }
  if (bundleManifest.contractDigest !== snapshot.contractDigest) fail("bundle and snapshot contract digests differ");
  if (recipeManifest.schema !== "auths.outcome-recipes/1") fail("unsupported recipe manifest schema");
  if (codeWalkthroughs.schema !== "auths.docs.code-walkthroughs/1") fail("unsupported code walkthrough schema");

  const productOwnedBundleOverrides = new Set([
    "typescript-public-api.txt",
    "python-public-api.txt",
    "public-topology.json",
  ]);
  for (const file of bundleManifest.files) {
    if (productOwnedBundleOverrides.has(file.path)) continue;
    const filePath = path.join(snapshotDirectory, "bundle", file.path);
    const bytes = await readFile(filePath);
    if (bytes.byteLength !== file.bytes || sha256(bytes) !== file.sha256) {
      fail(`product bundle file failed verification: ${file.path}`);
    }
  }

  const recipes = new Map();
  for (const recipe of recipeManifest.recipes) {
    assertString(recipe.id, "recipe id");
    if (recipes.has(recipe.id)) fail(`duplicate recipe id: ${recipe.id}`);
    const sources = {};
    for (const language of ["typescript", "python"]) {
      assertString(recipe[language], `${recipe.id} ${language} source`);
      const relativePath = recipe[language];
      const expectedDigest = snapshot.recipeDigests?.[relativePath];
      if (!/^[a-f0-9]{64}$/.test(expectedDigest ?? "")) fail(`missing recipe digest: ${relativePath}`);
      const sourcePath = path.resolve(snapshotDirectory, "recipes", relativePath);
      if (!isWithin(path.join(snapshotDirectory, "recipes"), sourcePath)) fail(`recipe source escapes snapshot: ${relativePath}`);
      const source = await readFile(sourcePath, "utf8");
      if (sha256(source) !== expectedDigest) fail(`recipe source digest mismatch: ${relativePath}`);
      sources[language] = { path: relativePath, source };
    }
    recipes.set(recipe.id, { ...recipe, sources });
  }

  const offlineVerificationFiles = {
    readme: "offline-verification/README.md",
    manifest: "offline-verification/Cargo.toml",
    source: "offline-verification/src/main.rs",
  };
  const offlineVerificationExample = {};
  for (const [name, relativePath] of Object.entries(offlineVerificationFiles)) {
    const expectedDigest = snapshot.exampleDigests?.[relativePath];
    if (!/^[a-f0-9]{64}$/.test(expectedDigest ?? "")) fail(`missing example digest: ${relativePath}`);
    const sourcePath = path.resolve(snapshotDirectory, "examples", relativePath);
    if (!isWithin(path.join(snapshotDirectory, "examples"), sourcePath)) fail(`example source escapes snapshot: ${relativePath}`);
    const source = await readFile(sourcePath, "utf8");
    if (sha256(source) !== expectedDigest) fail(`example source digest mismatch: ${relativePath}`);
    offlineVerificationExample[name] = source;
  }

  return {
    snapshot,
    bundleManifest,
    contract: await readJson(path.join(snapshotDirectory, "bundle", "contract.json")),
    recipeManifest,
    recipes,
    publicTopology: await readJson(path.join(snapshotDirectory, "bundle", "public-topology.json")),
    typescriptPublicApi: await readFile(path.join(snapshotDirectory, "bundle", "typescript-public-api.txt"), "utf8"),
    pythonPublicApi: await readFile(path.join(snapshotDirectory, "bundle", "python-public-api.txt"), "utf8"),
    typescriptRuntime: await readJson(path.join(snapshotDirectory, "product", "typescript-runtime-contract.json")),
    pythonRuntime: await readJson(path.join(snapshotDirectory, "product", "python-runtime-contract.json")),
    errorRegistry: await readJson(path.join(snapshotDirectory, "product", "error-registry.json")),
    journeyMatrix: await readJson(path.join(snapshotDirectory, "product", "customer-journey-matrix.json")),
    fixtureManifest: await readJson(path.join(snapshotDirectory, "conformance", "fixtures.json")),
    mutationManifest: await readJson(path.join(snapshotDirectory, "conformance", "mutations.json")),
    formalManifest: await readJson(path.join(snapshotDirectory, "conformance", "formal-vectors.json")),
    errorCodes: await readFile(path.join(snapshotDirectory, "protocol", "error-codes.md"), "utf8"),
    protocol: await readFile(path.join(snapshotDirectory, "protocol", "protocol.md"), "utf8"),
    registry: await readFile(path.join(snapshotDirectory, "protocol", "registry.md"), "utf8"),
    domainSeparation: await readFile(path.join(snapshotDirectory, "protocol", "domain-separation.md"), "utf8"),
    offlineVerificationExample,
    codeWalkthroughs,
  };
}

async function projectMdx(body, source, product) {
  let markdown = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  markdown = markdown.replace(/<NextSteps>\s*([\s\S]*?)\s*<\/NextSteps>/g, (_match, children) => `## Continue\n\n${children.trim()}`);
  markdown = replaceComponents(markdown, "ProductStatus", () => renderProductStatus(product));
  markdown = replaceComponents(markdown, "OutcomeBoundary", renderOutcomeBoundary);
  markdown = replaceComponents(markdown, "Recipe", (attributes) => renderRecipe(attributes, product));
  markdown = replaceComponents(markdown, "RepositoryExample", (attributes) => renderRepositoryExample(attributes, product));
  markdown = replaceComponents(markdown, "StableCodeTable", () => [
    "### Pinned stable failure taxonomy",
    "",
    sourceLink("core/spec/v1/error-codes.md", product),
    "",
    demoteHeadings(product.errorCodes, 2).trim(),
  ].join("\n"));
  markdown = replaceComponents(markdown, "DemoGallery", (attributes) => renderDemoGallery(attributes, product));
  markdown = replaceComponents(markdown, "GeneratedReference", (attributes) => renderGeneratedReference(attributes, product));
  if (/<[A-Z][A-Za-z0-9]*\b/.test(markdown)) fail(`unsupported MDX component in ${source}`);
  return markdown.trim();
}

function renderRecipe(attributes, product) {
  const id = attributes.id;
  assertString(id, "Recipe id");
  const recipe = product.recipes.get(id);
  if (!recipe) fail(`unknown Recipe id: ${id}`);
  const languages = attributes.language === undefined ? ["typescript", "python"] : [attributes.language];
  for (const language of languages) {
    if (language !== "typescript" && language !== "python") fail(`unsupported Recipe language: ${language}`);
  }
  const rendered = [
    `> Product-owned recipe \`${id}\` from [Auths ${shortCommit(product.snapshot.sourceCommit)}](${repositoryUrl("", product)}).`,
    `> Declared outcome contract: \`${recipe.expected}\`. This projection does not synthesize example output.`,
    "",
  ];
  for (const language of languages) {
    const source = recipe.sources[language];
    const qualification = language === "python" ? pythonRecipeQualification(recipe, product) : undefined;
    rendered.push(
      `### ${language === "typescript" ? "TypeScript" : "Python"} recipe`,
      "",
      ...(qualification === undefined ? [] : [
        "> **Qualification blocked — Python source does not match the pinned public API.**",
        ">",
        `> ${qualification}`,
        "",
      ]),
      sourceLink(`bindings/recipes/${source.path}`, product),
      "",
      ...renderCodeWalkthrough(codeSteps(product, "recipes", id, language, source.source), language === "typescript" ? "ts" : "python"),
    );
  }
  return rendered.join("\n").trimEnd();
}

function pythonRecipeQualification(recipe, product) {
  if (recipe.id !== "03-execute-exact-action") return undefined;
  const source = recipe.sources.python.source;
  const rootImport = source.match(/from\s+auths\s+import\s+(\([^)]*\)|[^\n]+)/s)?.[1] ?? "";
  if (!/\bverify_receipt\b/.test(rootImport)) return undefined;
  const exports = parsePythonPublicApi(product.pythonPublicApi);
  const rootExports = exports.get("auths") ?? new Set();
  const verifyExports = exports.get("auths.verify") ?? new Set();
  if (!rootExports.has("verify_receipt") && verifyExports.has("verify_receipt")) {
    return "The pinned recipe imports `verify_receipt` from `auths`, while the pinned installed API exports it only from `auths.verify`. The source is retained for review but must not be presented as runnable until the product recipe is corrected and re-executed.";
  }
  return undefined;
}

function parsePythonPublicApi(source) {
  const modules = new Map();
  let current;
  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trim();
    const heading = line.match(/^\[([^\]]+)\]$/);
    if (heading) {
      current = heading[1];
      modules.set(current, new Set());
    } else if (current !== undefined && line !== "" && !line.startsWith("#")) {
      modules.get(current).add(line);
    }
  }
  return modules;
}

function renderRepositoryExample(attributes, product) {
  assertString(attributes.path, "RepositoryExample path");
  if (attributes.path === "demos/offline-verification") {
    return renderOfflineVerificationExample(product);
  }
  return [
    `> Product-owned repository example: [\`${attributes.path}\`](${repositoryTreeUrl(attributes.path, product)}).`,
    `> Source revision: \`${product.snapshot.sourceCommit}\`. No output is synthesized by the documentation projection.`,
  ].join("\n");
}

function renderOfflineVerificationExample(product) {
  return [
    `> Product-owned external-consumer example from [\`demos/offline-verification\`](${repositoryTreeUrl("demos/offline-verification", product)}).`,
    `> Source revision: \`${product.snapshot.sourceCommit}\`. No output is synthesized by the documentation projection.`,
    "",
    sourceLink("demos/offline-verification/src/main.rs", product),
    "",
    ...renderCodeWalkthrough(codeSteps(product, "repositoryExamples", "demos/offline-verification", "rust", product.offlineVerificationExample.source), "rust"),
    "```bash",
    "# Run the pinned workspace example",
    "cargo run -p auths-proof-offline-example",
    "```",
  ].join("\n");
}

function codeSteps(product, section, id, language, source) {
  const configured = product.codeWalkthroughs?.[section]?.[id]?.[language];
  if (!Array.isArray(configured) || configured.length === 0) fail(`missing code walkthrough: ${section}/${id}/${language}`);
  const lines = source.trimEnd().split("\n");
  const covered = new Set();
  let previousEnd = 0;
  const steps = configured.map((step) => {
    assertObject(step, `code walkthrough step ${section}/${id}/${language}`);
    for (const field of ["id", "title", "description"]) assertString(step[field], `code walkthrough ${field}`);
    if (!Number.isInteger(step.startLine) || !Number.isInteger(step.endLine) || step.startLine < 1 || step.endLine < step.startLine || step.endLine > lines.length) {
      fail(`invalid code walkthrough range: ${section}/${id}/${language}/${step.id}`);
    }
    if (step.startLine <= previousEnd) fail(`overlapping or unordered code walkthrough range: ${section}/${id}/${language}/${step.id}`);
    if (step.endLine - step.startLine + 1 > 20) fail(`oversized code walkthrough step: ${section}/${id}/${language}/${step.id}`);
    previousEnd = step.endLine;
    for (let line = step.startLine; line <= step.endLine; line += 1) covered.add(line);
    const selected = lines.slice(step.startLine - 1, step.endLine);
    while (selected[0]?.trim() === "") selected.shift();
    while (selected.at(-1)?.trim() === "") selected.pop();
    const code = selected.join("\n");
    if (code === "") fail(`empty code walkthrough step: ${section}/${id}/${language}/${step.id}`);
    return { ...step, code };
  });
  const omitted = lines.flatMap((line, index) => line.trim() !== "" && !covered.has(index + 1) ? [index + 1] : []);
  if (omitted.length > 0) fail(`code walkthrough omits source lines: ${section}/${id}/${language} (${omitted.join(", ")})`);
  return steps;
}

function renderCodeWalkthrough(steps, language) {
  return steps.flatMap((step, index) => [
    `#### Step ${index + 1}: ${step.title}`,
    "",
    step.description,
    "",
    `_Pinned source lines ${step.startLine}${step.startLine === step.endLine ? "" : `–${step.endLine}`}; no output is synthesized._`,
    "",
    `\`\`\`${language}`,
    step.code,
    "```",
    "",
  ]);
}

function renderProductStatus(product) {
  return [
    "> **Prelaunch · pre-audit**",
    ">",
    "> The public surface is a repository preview. Pin the exact product revision before evaluating it, and do not treat the development composition as production durable.",
    `> Product revision: \`${product.snapshot.sourceCommit}\`.`,
  ].join("\n");
}

function renderOutcomeBoundary() {
  return [
    "| Outcome | Safe boundary |",
    "| --- | --- |",
    "| Denied | Provider was not reached |",
    "| Indeterminate | Required trustworthy facts were unavailable; provider was not reached |",
    "| Recoverable | Resume only through the original execution reference |",
    "| Provider unknown | Reconcile; never blindly retry |",
  ].join("\n");
}

function renderDemoGallery(attributes, product) {
  assertString(attributes.question, "DemoGallery question");
  assertString(attributes.maturity, "DemoGallery maturity");
  if (!Array.isArray(attributes.sources) || attributes.sources.length === 0) fail("DemoGallery sources must be a non-empty array");
  return [
    `**${attributes.maturity}**`,
    "",
    ...attributes.sources.map((source) => {
      assertString(source, "DemoGallery source");
      return `- [\`${source}\`](${repositoryTreeUrl(source, product)})`;
    }),
  ].join("\n");
}

function renderGeneratedReference(attributes, product) {
  assertString(attributes.kind, "GeneratedReference kind");
  if (attributes.kind === "typescript-sdk-symbols") {
    return renderTextArtifact("Installed TypeScript public API", "bindings/typescript/api/public-api.txt", product.typescriptPublicApi, product);
  }
  if (attributes.kind === "python-sdk-symbols") {
    return renderTextArtifact("Installed Python public API", "bindings/python/api/public-api.txt", product.pythonPublicApi, product);
  }
  if (attributes.kind === "executed-recipe") {
    assertString(attributes.source, "executed-recipe source");
    const match = [...product.recipes.values()].find((recipe) =>
      ["typescript", "python"].some((language) => `bindings/recipes/${recipe.sources[language].path}` === attributes.source));
    if (!match) fail(`executed-recipe source is not in the product snapshot: ${attributes.source}`);
    const language = attributes.source.includes("/typescript/") ? "typescript" : "python";
    return renderRecipe({ id: match.id, language }, product);
  }
  if (attributes.kind === "qualified-profile-status") return renderPublicTopology(product);
  if (attributes.kind === "typescript-runtime-and-publication-status") return renderTypeScriptRuntime(product);
  if (attributes.kind === "python-runtime-and-distribution-status") return renderPythonRuntime(product);
  if (attributes.kind === "product-results-and-errors") return renderProductErrors(product);
  if (attributes.kind === "canonical-fixture-inventory" || attributes.kind === "conformance-status") return renderConformanceStatus(product);
  if (attributes.kind === "independent-implementation-inventory") return renderJourneyStatus(product);
  if (attributes.kind === "verifier-limits") {
    return renderExtractedSection("Pinned verifier limits", "core/spec/v1/protocol.md", product.protocol, "Default and hard limits", product);
  }
  if (attributes.kind === "domain-separated-identifiers") {
    return renderMarkdownArtifact("Pinned domain-separation specification", "core/spec/v1/domain-separation.md", product.domainSeparation, product);
  }
  if (attributes.kind === "registry-inventory") {
    return renderMarkdownArtifact("Pinned registry specification", "core/spec/v1/registry.md", product.registry, product);
  }
  if (attributes.kind === "assurance-claims-and-implications") return renderAssuranceClaims(product);
  if (attributes.kind === "principal-adapter-matrix") {
    return ["Principal methods", "Signature suites", "Status methods"]
      .map((heading) => renderExtractedSection(`Pinned ${heading.toLowerCase()}`, "core/spec/v1/registry.md", product.registry, heading, product))
      .join("\n\n");
  }
  if (attributes.kind === "compiled-rust-example") return renderOfflineVerificationExample(product);
  return renderSourceBackedNotice(attributes, product);
}

function renderAssuranceClaims(product) {
  if (!Array.isArray(product.contract.claims)) fail("documentation contract has no assurance claims");
  return [
    "### Pinned assurance claims",
    "",
    `Documentation-contract revision: \`${product.bundleManifest.sourceCommit}\`.`,
    "",
    "| Claim | Status | Scope | Limitation |",
    "| --- | --- | --- | --- |",
    ...product.contract.claims.map((claim) => `| ${escapeTableCell(claim.statement)} | ${escapeTableCell(claim.status)} | ${escapeTableCell(claim.scope)} | ${escapeTableCell(claim.limitation)} |`),
  ].join("\n");
}

function escapeTableCell(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", " ");
}

function renderTypeScriptRuntime(product) {
  const runtime = product.typescriptRuntime;
  if (runtime.schema !== "auths.runtime-contract/1") fail("unsupported TypeScript runtime contract schema");
  return [
    "### TypeScript runtime contract",
    "",
    sourceLink("bindings/typescript/sdk-runtime-contract.json", product),
    "",
    `- Package: \`${runtime.package}\` \`${runtime.sdkVersion}\``,
    `- Public entry points: ${runtime.requiredSubpaths.map(code).join(", ")}`,
    `- Required WASM exports: ${runtime.requiredWasmExports.map(code).join(", ")}`,
    `- Qualified profiles: ${Object.entries(runtime.profiles).map(([name, version]) => code(`${name}/${version}`)).join(", ") || "none"}`,
    "- Publication: repository candidate; registry promotion is not asserted by this snapshot.",
  ].join("\n");
}

function renderPythonRuntime(product) {
  const runtime = product.pythonRuntime;
  if (runtime.schema !== "auths.python-runtime-contract/1") fail("unsupported Python runtime contract schema");
  return [
    "### Python runtime contract",
    "",
    sourceLink("bindings/python/sdk-runtime-contract.json", product),
    "",
    `- Package: \`${runtime.package.name}\` \`${runtime.package.version}\` · \`${runtime.package.wheelAbi}\``,
    `- Runtime: ${runtime.runtime.implementation} ${runtime.runtime.versions.map(code).join(", ")}`,
    `- Operating systems: ${runtime.runtime.operatingSystems.join(", ")}`,
    `- Public modules: ${runtime.modules.map(code).join(", ")}`,
    `- Distribution: wheels \`${runtime.distribution.wheels}\`; source distribution \`${runtime.distribution.sourceDistribution}\`; local compiler required \`${runtime.distribution.localCompilerRequired}\``,
  ].join("\n");
}

function renderProductErrors(product) {
  const registry = product.errorRegistry;
  if (registry.schema !== "auths.error-registry/1" || !Array.isArray(registry.definitions)) fail("unsupported product error registry schema");
  return [
    "### Product errors and safe responses",
    "",
    sourceLink("product/errors/v1/registry.json", product),
    "",
    "| Code | Family | Effect state | Recommended response |",
    "| --- | --- | --- | --- |",
    ...registry.definitions.map((entry) => {
      const effects = [...new Set(entry.outcomes.map((outcome) => outcome.effect))].join(", ");
      return `| \`${entry.code}\` | ${entry.family} | ${effects} | \`${entry.recommendedAction}\` |`;
    }),
  ].join("\n");
}

function renderConformanceStatus(product) {
  const fixtures = product.fixtureManifest.fixtures;
  const mutations = product.mutationManifest.mutations;
  const outcomes = product.formalManifest.outcomes;
  const theorems = product.formalManifest.theorems;
  if (!Array.isArray(fixtures) || !Array.isArray(mutations) || !Array.isArray(outcomes) || !Array.isArray(theorems)) {
    fail("invalid conformance snapshot");
  }
  const classes = new Map();
  for (const fixture of fixtures) {
    const classification = fixture.class ?? fixture.fixture_class ?? "unclassified";
    classes.set(classification, (classes.get(classification) ?? 0) + 1);
  }
  return [
    "### Pinned conformance evidence",
    "",
    `Product revision: \`${product.snapshot.sourceCommit}\`.`,
    "",
    `- Canonical fixtures: ${fixtures.length}`,
    `- Fixture classes: ${[...classes.entries()].sort(([left], [right]) => left.localeCompare(right)).map(([name, count]) => `${name} (${count})`).join(", ")}`,
    `- Adversarial mutations: ${mutations.length}`,
    `- Formal outcomes: ${outcomes.length}`,
    `- Formal theorems: ${theorems.length}`,
  ].join("\n");
}

function renderJourneyStatus(product) {
  const matrix = product.journeyMatrix;
  if (matrix.schema !== "auths.customer-journey-matrix/1") fail("unsupported customer journey matrix schema");
  const baseline = matrix.experience?.baseline;
  if (baseline === undefined) fail("customer journey matrix has no experience baseline");
  return [
    "### Cross-language journey evidence",
    "",
    sourceLink("bindings/customer-journey-matrix-v1.json", product),
    "",
    `- Semantic owner: ${matrix.semanticOwner}`,
    `- TypeScript public symbols: ${baseline.typescriptPublicSymbols}`,
    `- Python public symbols: ${baseline.pythonPublicSymbols}`,
    `- Maintained TypeScript recipes: ${baseline.maintainedTypescriptRecipes}`,
    `- Maintained Python recipes: ${baseline.maintainedPythonRecipes}`,
    `- Registered journeys: ${matrix.journeys.length}`,
  ].join("\n");
}

function renderPublicTopology(product) {
  const topology = product.publicTopology;
  if (topology.schema !== "auths.public-topology/1") fail("unsupported public-topology schema");
  return [
    "### Pinned public topology",
    "",
    sourceLink("bindings/public-topology-v1.json", product),
    "",
    `- Qualified profiles: ${topology.qualifiedProfiles.map((value) => `\`${value}\``).join(", ") || "none"}`,
    `- Framework contracts: ${topology.frameworkContracts.map((value) => `\`${value}\``).join(", ") || "none"}`,
    "",
    "| Layer | TypeScript | Python |",
    "| --- | --- | --- |",
    ...topology.layers.map((layer) => `| ${layer.name} | ${layer.typescript.map(code).join(", ")} | ${layer.python.map(code).join(", ")} |`),
  ].join("\n");
}

function renderTextArtifact(title, source, contents, product) {
  return [
    `### ${title}`,
    "",
    sourceLink(source, product),
    "",
    "```text",
    contents.trimEnd(),
    "```",
  ].join("\n");
}

function renderMarkdownArtifact(title, source, contents, product) {
  return [
    `### ${title}`,
    "",
    sourceLink(source, product),
    "",
    demoteHeadings(contents, 2).trim(),
  ].join("\n");
}

function renderExtractedSection(title, source, contents, heading, product) {
  const pattern = new RegExp(`^## ${escapeRegex(heading)}\\s*$([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m");
  const match = contents.match(pattern);
  if (!match) fail(`cannot find section ${heading} in ${source}`);
  return [
    `### ${title}`,
    "",
    sourceLink(source, product),
    "",
    match[1].trim(),
  ].join("\n");
}

function renderSourceBackedNotice(attributes, product) {
  const rawSources = attributes.sources ?? attributes.source;
  const sources = Array.isArray(rawSources)
    ? rawSources
    : typeof rawSources === "string"
      ? rawSources.split(";").map((source) => source.trim()).filter(Boolean)
      : [];
  const included = [attributes.include, attributes.show, attributes.groupBy].filter((value) => typeof value === "string");
  return [
    `> **Pinned reference request: ${attributes.kind}.**`,
    `> Product revision: \`${product.snapshot.sourceCommit}\`.`,
    ...(sources.length > 0 ? [`> Declared sources: ${sources.map((source) => `\`${source}\``).join(", ")}.`] : []),
    ...(included.length > 0 ? [`> Requested projection: ${included.join("; ")}.`] : []),
    "> The current product snapshot does not carry a structured artifact for this table, so this Markdown projection does not invent one.",
  ].join("\n");
}

function replaceComponents(markdown, name, render) {
  const pattern = new RegExp(`<${name}\\b([\\s\\S]*?)\\/>`, "g");
  return markdown.replace(pattern, (_match, rawAttributes) => render(parseAttributes(rawAttributes)));
}

function parseAttributes(raw) {
  const attributes = {};
  const pattern = /([A-Za-z][A-Za-z0-9]*)\s*=\s*("([^"]*)"|\{([\s\S]*?)\})/g;
  let remainder = raw;
  for (const match of raw.matchAll(pattern)) {
    const [whole, name, , stringValue, expression] = match;
    if (Object.hasOwn(attributes, name)) fail(`duplicate MDX attribute: ${name}`);
    let value = stringValue;
    if (stringValue === undefined) {
      try {
        value = JSON.parse(expression);
      } catch {
        fail(`unsupported MDX attribute expression for ${name}`);
      }
    }
    attributes[name] = value;
    remainder = remainder.replace(whole, " ");
  }
  if (remainder.trim() !== "") fail(`unsupported MDX attributes: ${remainder.trim()}`);
  return attributes;
}

function parseFrontmatter(source, name) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) fail(`missing frontmatter: ${name}`);
  const frontmatter = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line === "") continue;
    const separator = line.indexOf(":");
    if (separator <= 0) fail(`unsupported frontmatter line in ${name}: ${rawLine}`);
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if (Object.hasOwn(frontmatter, key)) fail(`duplicate frontmatter key in ${name}: ${key}`);
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    frontmatter[key] = value;
  }
  return { frontmatter, body: source.slice(match[0].length).trim() };
}

function validateFrontmatter(frontmatter, source) {
  const allowed = new Set(["title", "description", "status"]);
  for (const key of Object.keys(frontmatter)) if (!allowed.has(key)) fail(`unsupported frontmatter key in ${source}: ${key}`);
  assertString(frontmatter.title, `${source} title`);
  assertString(frontmatter.description, `${source} description`);
  if (frontmatter.description.length < 40) fail(`description is too short in ${source}`);
  assertString(frontmatter.status, `${source} status`);
}

function validateBody(body, source) {
  const prose = body.replace(/```[\s\S]*?```/g, "");
  const headings = prose.match(/^# .+$/gm) ?? [];
  if (headings.length !== 1) fail(`${source} must contain exactly one level-one heading`);
  if (body.length < 300) fail(`${source} is too short to be a substantive page`);
}

function validateProjectedHeading(page) {
  const sourceHeading = page.body.match(/^# .+$/m)?.[0];
  if (sourceHeading === undefined || !page.markdown.startsWith(sourceHeading)) {
    fail(`projected Markdown changed or displaced the page heading: ${page.source}`);
  }
}

async function findMdxFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findMdxFiles(entryPath));
    else if (entry.isFile() && entry.name.endsWith(".mdx")) files.push(entryPath);
  }
  return files;
}

function validateRoute(value, label) {
  assertString(value, label);
  if (!value.startsWith("/") || value.includes("//") || value.includes("..") || value.includes("?") || value.includes("#")) fail(`invalid ${label}: ${value}`);
  if (value !== "/" && (value.endsWith("/") || path.posix.extname(value) !== "")) fail(`invalid ${label}: ${value}`);
  return value;
}

function validateSource(value) {
  assertString(value, "page source");
  if (path.isAbsolute(value) || value.includes("\\") || value.split("/").includes("..") || path.posix.extname(value) !== ".mdx") {
    fail(`invalid page source: ${value}`);
  }
  return value;
}

function markdownDestination(route) {
  const relativePath = route === "/" ? "index.md" : `${route.slice(1)}.md`;
  const destination = path.resolve(publicDirectory, relativePath);
  if (!isWithin(publicDirectory, destination)) fail(`route escapes public directory: ${route}`);
  return destination;
}

function publicRelative(file) {
  const value = path.relative(publicDirectory, file).split(path.sep).join("/");
  if (value === "" || value.startsWith("../") || path.isAbsolute(value)) fail(`generated file escapes public directory: ${file}`);
  return value;
}

async function cleanStaleGeneratedFiles(currentFiles) {
  if (!(await exists(ownershipPath))) return;
  const previous = await readJson(ownershipPath);
  if (previous.schema !== "auths.docs.generated-files/1" || previous.generator !== "tools/content/build.mjs" || !Array.isArray(previous.files)) {
    fail("generated-file ownership record is invalid");
  }
  const current = new Set(currentFiles);
  for (const file of previous.files) {
    assertString(file, "owned generated file");
    if (path.isAbsolute(file) || file.includes("\\") || file.split("/").includes("..")) fail(`invalid owned generated file: ${file}`);
    if (current.has(file)) continue;
    const target = path.resolve(publicDirectory, file);
    if (!isWithin(publicDirectory, target)) fail(`owned generated file escapes public directory: ${file}`);
    try {
      await unlink(target);
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
  }
}

function markdownUrl(route) {
  return route === "/" ? "/index.md" : `${route}.md`;
}

function pageId(route) {
  const name = route === "/" ? "home" : route.slice(1).replaceAll("/", ".");
  return `auths.page.${name}/1`;
}

function plainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<!--[^]*?-->/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[|>*_`~-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function demoteHeadings(markdown, levels) {
  return markdown.replace(/^(#{1,6})\s/gm, (_match, hashes) => `${"#".repeat(Math.min(6, hashes.length + levels))} `);
}

function sourceLink(source, product, commit = product.snapshot.sourceCommit) {
  return `Source: [\`${source}\`](${repositoryUrl(source, product, commit)}) at \`${commit}\`.`;
}

function repositoryUrl(source, product, commit = product.snapshot.sourceCommit) {
  const encoded = source.split("/").filter(Boolean).map(encodeURIComponent).join("/");
  return `https://github.com/auths-dev/auths-proof/${encoded === "" ? "tree" : "blob"}/${commit}${encoded === "" ? "" : `/${encoded}`}`;
}

function repositoryTreeUrl(source, product, commit = product.snapshot.sourceCommit) {
  const encoded = source.split("/").filter(Boolean).map(encodeURIComponent).join("/");
  return `https://github.com/auths-dev/auths-proof/tree/${commit}${encoded === "" ? "" : `/${encoded}`}`;
}

function shortCommit(commit) {
  return commit.slice(0, 12);
}

function code(value) {
  return `\`${value}\``;
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function ensureNewline(value) {
  return `${value.trimEnd()}\n`;
}

function json(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function relative(file) {
  return path.relative(root, file).split(path.sep).join("/");
}

function isWithin(parent, child) {
  const relativePath = path.relative(path.resolve(parent), path.resolve(child));
  return relativePath === "" || (!relativePath.startsWith("..") && !path.isAbsolute(relativePath));
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function readJson(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    fail(`cannot read JSON ${relative(file)}: ${error.message}`);
  }
}

function assertObject(value, label) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) fail(`${label} must be an object`);
}

function assertString(value, label) {
  if (typeof value !== "string" || value.trim() === "" || [...value].some((character) => character.codePointAt(0) < 32)) fail(`${label} must be a non-empty string`);
}

function fail(message) {
  throw new TypeError(message);
}
