import contract from "../../product-snapshot/bundle/contract.json" with { type: "json" };
import codeWalkthroughs from "../../content-v2/code-walkthroughs.json" with { type: "json" };
import manifest from "../../product-snapshot/bundle/manifest.json" with { type: "json" };
import topology from "../../product-snapshot/bundle/public-topology.json" with { type: "json" };
import runtimeFacts from "../../product-snapshot/bundle/runtime-facts.json" with { type: "json" };
import pythonPublicApi from "../../product-snapshot/bundle/python-public-api.txt?raw";
import typescriptPublicApi from "../../product-snapshot/bundle/typescript-public-api.txt?raw";
import errorCodesSource from "../../product-snapshot/protocol/error-codes.md?raw";
import registrySource from "../../product-snapshot/protocol/registry.md?raw";
import protocolSource from "../../product-snapshot/protocol/protocol.md?raw";
import domainSeparationSource from "../../product-snapshot/protocol/domain-separation.md?raw";
import recipeManifest from "../../product-snapshot/recipes/manifest.json" with { type: "json" };
import recipeEvidence from "../../product-snapshot/recipes/experience-evidence.json" with { type: "json" };
import errorRegistry from "../../product-snapshot/product/error-registry.json" with { type: "json" };
import typescriptRuntime from "../../product-snapshot/product/typescript-runtime-contract.json" with { type: "json" };
import pythonRuntime from "../../product-snapshot/product/python-runtime-contract.json" with { type: "json" };
import journeyMatrix from "../../product-snapshot/product/customer-journey-matrix.json" with { type: "json" };
import fixtureManifest from "../../product-snapshot/conformance/fixtures.json" with { type: "json" };
import mutationManifest from "../../product-snapshot/conformance/mutations.json" with { type: "json" };
import formalManifest from "../../product-snapshot/conformance/formal-vectors.json" with { type: "json" };
import pythonIdentity from "../../product-snapshot/recipes/python/01_authenticate_identity.py?raw";
import pythonVerify from "../../product-snapshot/recipes/python/02_verify_authority.py?raw";
import pythonExecute from "../../product-snapshot/recipes/python/03_execute_exact_action.py?raw";
import pythonDelegate from "../../product-snapshot/recipes/python/04_delegate_to_agent.py?raw";
import pythonPlan from "../../product-snapshot/recipes/python/05_cross_organization_plan.py?raw";
import typescriptIdentity from "../../product-snapshot/recipes/typescript/01-authenticate-identity.ts?raw";
import typescriptVerify from "../../product-snapshot/recipes/typescript/02-verify-authority.ts?raw";
import typescriptExecute from "../../product-snapshot/recipes/typescript/03-execute-exact-action.ts?raw";
import typescriptDelegate from "../../product-snapshot/recipes/typescript/04-delegate-to-agent.ts?raw";
import typescriptPlan from "../../product-snapshot/recipes/typescript/05-cross-organization-plan.ts?raw";
import offlineVerificationReadme from "../../product-snapshot/examples/offline-verification/README.md?raw";
import offlineVerificationManifest from "../../product-snapshot/examples/offline-verification/Cargo.toml?raw";
import offlineVerificationSource from "../../product-snapshot/examples/offline-verification/src/main.rs?raw";
import snapshot from "../../product-snapshot/snapshot.json" with { type: "json" };

export type ProductLanguage = "typescript" | "python";

export type ProductCodeStep = Readonly<{
  id: string;
  title: string;
  description: string;
  code: string;
  startLine: number;
  endLine: number;
}>;

export type ProductCodeWalkthrough = Readonly<{
  language: ProductLanguage | "rust";
  label: string;
  steps: readonly ProductCodeStep[];
}>;

export type ProductRecipe = Readonly<{
  id: string;
  expected: string;
  sources: Readonly<Record<ProductLanguage, string>>;
  sourcePaths: Readonly<Record<ProductLanguage, string>>;
}>;

const sources = {
  "01-authenticate-identity": { typescript: typescriptIdentity, python: pythonIdentity },
  "02-verify-authority": { typescript: typescriptVerify, python: pythonVerify },
  "03-execute-exact-action": { typescript: typescriptExecute, python: pythonExecute },
  "04-delegate-to-agent": { typescript: typescriptDelegate, python: pythonDelegate },
  "05-cross-organization-plan": { typescript: typescriptPlan, python: pythonPlan },
} as const;

export const productSnapshot = Object.freeze({
  snapshot,
  manifest,
  contract,
  topology,
  runtimeFacts,
  recipeEvidence,
  errorRegistry,
  typescriptRuntime,
  pythonRuntime,
  journeyMatrix,
  fixtureManifest,
  mutationManifest,
  formalManifest,
  errorCodesSource,
  registrySource,
  protocolSource,
  domainSeparationSource,
  offlineVerificationExample: Object.freeze({
    readme: offlineVerificationReadme,
    manifest: offlineVerificationManifest,
    source: offlineVerificationSource,
  }),
});

export const productRecipes: readonly ProductRecipe[] = Object.freeze(recipeManifest.recipes.map((recipe) => {
  const source = sources[recipe.id as keyof typeof sources];
  if (!source) throw new TypeError(`product snapshot contains an unsupported recipe: ${recipe.id}`);
  return Object.freeze({
    id: recipe.id,
    expected: recipe.expected,
    sources: source,
    sourcePaths: Object.freeze({ typescript: recipe.typescript, python: recipe.python }),
  });
}));

export function productRecipe(id: string): ProductRecipe {
  const recipe = productRecipes.find((candidate) => candidate.id === id);
  if (!recipe) throw new TypeError(`unknown product recipe: ${id}`);
  return recipe;
}

export function recipeWalkthroughs(id: string, language?: ProductLanguage): readonly ProductCodeWalkthrough[] {
  const recipe = productRecipe(id);
  const configured = configuredWalkthrough("recipes", id);
  const languages = language === undefined ? (["typescript", "python"] as const) : [language];
  return Object.freeze(languages.map((candidate) => Object.freeze({
    language: candidate,
    label: candidate === "typescript" ? "TypeScript" : "Python",
    steps: sliceWalkthrough(recipe.sources[candidate], configured[candidate], `${id} ${candidate}`),
  })));
}

export function repositoryWalkthrough(path: "demos/offline-verification"): ProductCodeWalkthrough {
  const configured = configuredWalkthrough("repositoryExamples", path);
  return Object.freeze({
    language: "rust",
    label: "Rust",
    steps: sliceWalkthrough(productSnapshot.offlineVerificationExample.source, configured.rust, `${path} rust`),
  });
}

type WalkthroughSection = "recipes" | "repositoryExamples";
type ConfiguredStep = Readonly<{ id: string; title: string; description: string; startLine: number; endLine: number }>;

function configuredWalkthrough(section: WalkthroughSection, id: string): Record<string, readonly ConfiguredStep[]> {
  if (codeWalkthroughs.schema !== "auths.docs.code-walkthroughs/1") throw new TypeError("unsupported code walkthrough schema");
  const collection = codeWalkthroughs[section] as Record<string, Record<string, readonly ConfiguredStep[]>>;
  const configured = collection[id];
  if (configured === undefined) throw new TypeError(`missing code walkthrough: ${section}/${id}`);
  return configured;
}

function sliceWalkthrough(source: string, configured: readonly ConfiguredStep[] | undefined, label: string): readonly ProductCodeStep[] {
  if (!Array.isArray(configured) || configured.length === 0) throw new TypeError(`empty code walkthrough: ${label}`);
  const lines = source.trimEnd().split("\n");
  const covered = new Set<number>();
  let previousEnd = 0;
  const steps = configured.map((step) => {
    if (!step.id || !step.title || !step.description) throw new TypeError(`incomplete code walkthrough step: ${label}`);
    if (!Number.isInteger(step.startLine) || !Number.isInteger(step.endLine) || step.startLine < 1 || step.endLine < step.startLine || step.endLine > lines.length) {
      throw new TypeError(`invalid code walkthrough range: ${label}/${step.id}`);
    }
    if (step.endLine - step.startLine + 1 > 20) throw new TypeError(`oversized code walkthrough step: ${label}/${step.id}`);
    if (step.startLine <= previousEnd) throw new TypeError(`overlapping or unordered code walkthrough range: ${label}/${step.id}`);
    previousEnd = step.endLine;
    for (let line = step.startLine; line <= step.endLine; line += 1) covered.add(line);
    const selected = lines.slice(step.startLine - 1, step.endLine);
    while (selected[0]?.trim() === "") selected.shift();
    while (selected.at(-1)?.trim() === "") selected.pop();
    const code = selected.join("\n");
    if (!code) throw new TypeError(`empty code walkthrough step: ${label}/${step.id}`);
    return Object.freeze({ ...step, code });
  });
  const omitted = lines.flatMap((line, index) => line.trim() !== "" && !covered.has(index + 1) ? [index + 1] : []);
  if (omitted.length > 0) throw new TypeError(`code walkthrough omits source lines: ${label} (${omitted.join(", ")})`);
  return Object.freeze(steps);
}

export function publicApi(language: ProductLanguage): readonly Readonly<{ entrypoint: string; symbol: string; kind: string }>[] {
  const source = language === "typescript" ? typescriptPublicApi : pythonPublicApi;
  if (language === "typescript") {
    return Object.freeze(source.split("\n").filter((line) => line && !line.startsWith("#")).map((line) => {
      const [entrypoint, symbol, kind] = line.split("\t");
      return Object.freeze({ entrypoint, symbol, kind });
    }));
  }
  let entrypoint = "auths";
  const entries: Readonly<{ entrypoint: string; symbol: string; kind: string }>[] = [];
  for (const line of source.split("\n")) {
    const moduleName = line.match(/^\[([^\]]+)\]$/)?.[1];
    if (moduleName) entrypoint = moduleName;
    else if (line) entries.push(Object.freeze({ entrypoint, symbol: line, kind: "public" }));
  }
  return Object.freeze(entries);
}

export function recipeLanguageStatus(id: string, language: ProductLanguage): Readonly<{ runnable: boolean; reason: string | null }> {
  const recipe = productRecipe(id);
  if (language === "python" && /^from auths import .*\bverify_receipt\b/m.test(recipe.sources.python)) {
    const rootExportsReceipt = publicApi("python").some((entry) => entry.entrypoint === "auths" && entry.symbol === "verify_receipt");
    if (!rootExportsReceipt) return Object.freeze({ runnable: false, reason: "The maintained source imports verify_receipt from auths, but the pinned public inventory exports it from auths.verify." });
  }
  return Object.freeze({ runnable: true, reason: null });
}

export type StableCode = Readonly<{ code: string; stage: string | null; meaning: string; decision: "authorized" | "denied" | "indeterminate" | "runtime" | "reserved" }>;

export function stableCodes(): readonly StableCode[] {
  let decision: StableCode["decision"] | null = null;
  const result: StableCode[] = [];
  for (const line of errorCodesSource.split("\n")) {
    const heading = line.match(/^## (Authorized|Denied|Indeterminate|Outer runtime failures|Reserved V1 codes)$/)?.[1];
    if (heading) {
      decision = heading === "Outer runtime failures" ? "runtime" : heading === "Reserved V1 codes" ? "reserved" : heading.toLowerCase() as StableCode["decision"];
      continue;
    }
    if (!decision || !line.startsWith("| `")) continue;
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim().replace(/^`|`$/g, ""));
    if (cells.length === 2) result.push(Object.freeze({ code: cells[0], stage: null, meaning: cells[1], decision }));
    if (cells.length === 3) result.push(Object.freeze({ code: cells[0], stage: cells[1], meaning: cells[2], decision }));
  }
  return Object.freeze(result);
}
