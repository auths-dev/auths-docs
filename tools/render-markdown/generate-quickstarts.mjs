import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { quickstarts } from "../../app/lib/quickstarts.ts";
import { verifiedPageGraph } from "../../app/lib/content-graph.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
for (const quickstart of quickstarts) {
  const page = verifiedPageGraph.pages.find((candidate) => candidate.uses.scenarios.includes(quickstart.id) && candidate.path.endsWith(`/quickstarts/${quickstart.slug}`));
  if (!page) throw new TypeError(`quickstart page is missing: ${quickstart.id}`);
  const lines = [`# ${quickstart.title}`, "", quickstart.description, "", `Scenario: \`${quickstart.id}\` · Expected time: ${quickstart.minutes} minutes`, "", "## 1. Start from a clean consumer", "", "Install the selected SDK in a supported runtime. Provider credentials stay behind the closed gateway.", "", "## 2. Name the exact boundary", "", `- Allowed: ${quickstart.permitted}`, `- Prohibited: ${quickstart.prohibited}`, "", "## 3. Execute the permitted effect", "", `Expected outcome: \`${quickstart.success}\`.`, "", "## 4. Break safely", "", `Expected stable denial: \`${quickstart.failure}\`. The provider is not reached.`, "", "## 5. Continue", "", "Keep the scenario as a conformance fixture while replacing development adapters.", "", `[Download exact cross-language project](/downloads/quickstarts/${quickstart.slug}.json)`, "", `_Page identity: ${page.id} · Contract digest: ${verifiedPageGraph.contractDigest}_`, ""];
  const output = path.join(root, "public", "get-started", "quickstarts", `${quickstart.slug}.md`);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${lines.join("\n")}\n`, "utf8");
}
