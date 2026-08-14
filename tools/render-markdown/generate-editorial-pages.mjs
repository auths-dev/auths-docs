import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assuranceClaims, verifiedPageGraph } from "../../app/lib/content-graph.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const pages = verifiedPageGraph.pages.filter((page) => page.owner === "editorial" && page.path !== "/");

for (const page of pages) {
  const lines = [`# ${page.title}`, "", page.description, ""];
  for (const section of page.sections) {
    lines.push(`## ${section.title}`, "");
    if (section.provenance === "editorial-narrative") lines.push(...section.body.flatMap((paragraph) => [paragraph, ""]));
    if (section.provenance === "tested-scenario") lines.push(`Tested scenario: \`${section.scenario}\`${section.step ? `, step \`${section.step}\`` : ""}.`, "");
    if (section.provenance === "generated-fact" && section.factKind === "claim") {
      const claim = assuranceClaims.find((candidate) => candidate.id === section.fact);
      if (!claim) throw new TypeError(`unknown claim ${section.fact}`);
      lines.push(
        `Claim: \`${claim.id}\` · status \`${claim.status}\``, "",
        claim.statement, "",
        `Evidence: \`${claim.evidence}\``, "",
        `SHA-256: \`${claim.evidenceSha256}\``, "",
        "Reproduce:", "",
        ...claim.reproduction.map((command) => `- \`${command}\``), "",
        `Scope: ${claim.scope}`, "",
        `Limitation: ${claim.limitation}`, "",
      );
    } else if (section.provenance === "generated-fact") lines.push(`Generated ${section.factKind}: \`${section.fact}\`.`, "");
  }
  lines.push(`_Page identity: ${page.id} · Contract digest: ${verifiedPageGraph.contractDigest}_`, "");
  const output = path.join(root, "public", `${page.path.slice(1)}.md`);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${lines.join("\n")}\n`, "utf8");
}
