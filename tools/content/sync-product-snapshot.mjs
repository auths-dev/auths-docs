import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const execute = promisify(execFile);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const options = parseOptions(process.argv.slice(2));
const bundleDirectory = path.resolve(options.bundle);
const productDirectory = path.resolve(options.product);
const outputDirectory = path.join(root, "product-snapshot");
const manifest = JSON.parse(await readFile(path.join(bundleDirectory, "manifest.json"), "utf8"));
const { stdout: sourceCommitOutput } = await execute("git", ["rev-parse", "HEAD"], { cwd: productDirectory });
const sourceCommit = sourceCommitOutput.trim();

if (manifest.schema !== "auths.docs.bundle/1") throw new TypeError("unsupported Auths documentation bundle");
if (!/^[a-f0-9]{40}$/.test(manifest.sourceCommit)) throw new TypeError("documentation bundle source commit is invalid");

for (const file of manifest.files) {
  const bytes = await readFile(path.join(bundleDirectory, file.path));
  const digest = createHash("sha256").update(bytes).digest("hex");
  if (digest !== file.sha256 || bytes.byteLength !== file.bytes) {
    throw new TypeError(`documentation bundle file failed verification: ${file.path}`);
  }
}

const recipesDirectory = path.join(productDirectory, "bindings", "recipes");
const recipeManifest = JSON.parse(await readFile(path.join(recipesDirectory, "manifest.json"), "utf8"));
if (recipeManifest.schema !== "auths.outcome-recipes/1") throw new TypeError("unsupported Auths recipe manifest");

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(path.join(outputDirectory, "bundle"), { recursive: true });
await mkdir(path.join(outputDirectory, "recipes", "typescript"), { recursive: true });
await mkdir(path.join(outputDirectory, "recipes", "python"), { recursive: true });
await mkdir(path.join(outputDirectory, "protocol"), { recursive: true });
await mkdir(path.join(outputDirectory, "product"), { recursive: true });
await mkdir(path.join(outputDirectory, "conformance"), { recursive: true });
await mkdir(path.join(outputDirectory, "examples", "offline-verification", "src"), { recursive: true });

await copyFile(path.join(bundleDirectory, "manifest.json"), path.join(outputDirectory, "bundle", "manifest.json"));
for (const file of manifest.files) {
  await copyFile(path.join(bundleDirectory, file.path), path.join(outputDirectory, "bundle", file.path));
}

// Public surfaces are copied from the selected product revision. The docs
// contract can advance on a separate branch, so its source revision is
// recorded independently below rather than silently replacing product truth.
await copyFile(path.join(productDirectory, "bindings", "typescript", "api", "public-api.txt"), path.join(outputDirectory, "bundle", "typescript-public-api.txt"));
await copyFile(path.join(productDirectory, "bindings", "python", "api", "public-api.txt"), path.join(outputDirectory, "bundle", "python-public-api.txt"));
await copyFile(path.join(productDirectory, "bindings", "public-topology-v1.json"), path.join(outputDirectory, "bundle", "public-topology.json"));

await copyFile(path.join(recipesDirectory, "manifest.json"), path.join(outputDirectory, "recipes", "manifest.json"));
await copyFile(path.join(recipesDirectory, "experience-evidence.json"), path.join(outputDirectory, "recipes", "experience-evidence.json"));
for (const recipe of recipeManifest.recipes) {
  await copyFile(path.join(recipesDirectory, recipe.typescript), path.join(outputDirectory, "recipes", recipe.typescript));
  await copyFile(path.join(recipesDirectory, recipe.python), path.join(outputDirectory, "recipes", recipe.python));
}

const protocolFiles = [
  "protocol.md",
  "verification-algorithm.md",
  "error-codes.md",
  "registry.md",
  "domain-separation.md",
  "auths-proof.cddl",
  "did-key.md",
  "did-web.md",
  "did-keri.md",
  "spiffe-x509.md",
  "webauthn.md",
  "hsm-attested.md",
];
for (const file of protocolFiles) {
  await copyFile(path.join(productDirectory, "core", "spec", "v1", file), path.join(outputDirectory, "protocol", file));
}

const productFiles = {
  "error-registry.json": "product/errors/v1/registry.json",
  "typescript-runtime-contract.json": "bindings/typescript/sdk-runtime-contract.json",
  "python-runtime-contract.json": "bindings/python/sdk-runtime-contract.json",
  "customer-journey-matrix.json": "bindings/customer-journey-matrix-v1.json",
};
for (const [target, source] of Object.entries(productFiles)) {
  await copyFile(path.join(productDirectory, source), path.join(outputDirectory, "product", target));
}

const conformanceFiles = {
  "fixtures.json": "core/fixtures/v1/manifest.json",
  "mutations.json": "core/conformance/v1/mutations.json",
  "formal-vectors.json": "core/formal-vectors/v1/manifest.json",
};
for (const [target, source] of Object.entries(conformanceFiles)) {
  await copyFile(path.join(productDirectory, source), path.join(outputDirectory, "conformance", target));
}

const exampleFiles = {
  "offline-verification/README.md": "demos/offline-verification/README.md",
  "offline-verification/Cargo.toml": "demos/offline-verification/Cargo.toml",
  "offline-verification/src/main.rs": "demos/offline-verification/src/main.rs",
};
for (const [target, source] of Object.entries(exampleFiles)) {
  await copyFile(path.join(productDirectory, source), path.join(outputDirectory, "examples", target));
}

const recipeFiles = recipeManifest.recipes.flatMap((recipe) => [recipe.typescript, recipe.python]);
const recipeDigests = Object.fromEntries(await Promise.all(recipeFiles.map(async (file) => {
  const bytes = await readFile(path.join(recipesDirectory, file));
  return [file, createHash("sha256").update(bytes).digest("hex")];
})));
const exampleDigests = Object.fromEntries(await Promise.all(Object.keys(exampleFiles).map(async (file) => {
  const bytes = await readFile(path.join(outputDirectory, "examples", file));
  return [file, createHash("sha256").update(bytes).digest("hex")];
})));

await writeFile(path.join(outputDirectory, "snapshot.json"), `${JSON.stringify({
  schema: "auths.docs.product-snapshot/1",
  sourceCommit,
  docsContractSourceCommit: manifest.sourceCommit,
  contractDigest: manifest.contractDigest,
  recipeManifest: "bindings/recipes/manifest.json",
  recipeDigests,
  exampleDigests,
  protocolFiles,
}, null, 2)}\n`);

console.log(`Auths product snapshot updated from ${sourceCommit}`);

function parseOptions(args) {
  const values = {};
  for (let index = 0; index < args.length; index += 2) {
    const key = args[index];
    const value = args[index + 1];
    if ((key !== "--bundle" && key !== "--product") || value === undefined) {
      throw new TypeError("usage: node tools/content/sync-product-snapshot.mjs --bundle <directory> --product <auths-proof>");
    }
    values[key.slice(2)] = value;
  }
  if (!values.bundle || !values.product) {
    throw new TypeError("usage: node tools/content/sync-product-snapshot.mjs --bundle <directory> --product <auths-proof>");
  }
  return values;
}
