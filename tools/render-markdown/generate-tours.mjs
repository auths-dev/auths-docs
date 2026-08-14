import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { contentPageById, runtimeOutcomes, verifiedPageGraph } from "../../app/lib/content-graph.ts";
import { pageById } from "../../app/lib/page-graph.ts";
import { tours } from "../../app/lib/tours.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
for (const tour of tours) {
  const page = contentPageById(tour.page);
  const lines = [`# ${page.title}`, "", page.description, "", "## The path at a glance", "", tour.diagram.nodes.map((node, index) => `${index + 1}. ${node}`).join("\n"), "", `Text equivalent: ${tour.diagram.text}`, "", "## What remains true", "", ...tour.invariants.map((item) => `- ${item}`), ""];
  if (page.uses.endpoints.length > 0) lines.push("## Closed runtime outcomes", "", ...runtimeOutcomes.map((outcome) => `- \`${outcome}\``), "");
  lines.push("## Failure branches", "", "| Trigger | Result | Safe response |", "|---|---|---|", ...tour.failures.map((failure) => `| ${failure.trigger} | ${failure.result} | ${failure.response} |`), "", "## Use this when", "", tour.useWhen, "", "## Do not use this when", "", tour.avoidWhen, "", "## Continue from here", "", ...tour.related.map((id) => { const related = pageById(id); return `- [${related.title}](${related.path}) — ${related.description}`; }), "", `_Page identity: ${page.id} · Contract digest: ${verifiedPageGraph.contractDigest}_`, "");
  const output = path.join(root, "public", `${page.path.slice(1)}.md`);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${lines.join("\n")}\n`, "utf8");
}
