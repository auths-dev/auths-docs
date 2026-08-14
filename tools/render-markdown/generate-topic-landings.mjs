import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pageById } from "../../app/lib/page-graph.ts";
import { topicLandings } from "../../app/lib/topic-landings.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

for (const landing of topicLandings) {
  const page = pageById(landing.page);
  const recommended = pageById(landing.recommendation.target);
  const lines = [
    `# ${page.title}`,
    "",
    page.description,
    "",
    `## Recommended: [${landing.recommendation.label}](${recommended.path})`,
    "",
    landing.recommendation.description,
    "",
  ];
  for (const group of landing.groups) {
    lines.push(`## ${group.title}`, "");
    for (const card of group.cards) {
      const target = pageById(card.target);
      lines.push(`- [${card.title}](${target.path}) — ${card.description}`);
    }
    lines.push("");
  }
  lines.push(`_Page identity: ${page.id} · Product contract: ${pageById(landing.page).id}_`, "");
  const output = path.join(root, "public", `${page.path.slice(1)}.md`);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${lines.join("\n")}\n`, "utf8");
}
