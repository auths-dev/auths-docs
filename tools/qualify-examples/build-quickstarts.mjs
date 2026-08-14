import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { quickstartDefinitions, quickstartSources } from "../../examples/quickstarts.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
for (const definition of quickstartDefinitions) {
  const payload = { schema: "auths.docs.quickstart/1", ...definition, sources: quickstartSources(definition) };
  const canonical = `${JSON.stringify(payload, null, 2)}\n`;
  const digest = createHash("sha256").update(canonical).digest("hex");
  const output = path.join(root, "public", "downloads", "quickstarts", `${definition.slug}.json`);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify({ ...payload, digest }, null, 2)}\n`, "utf8");
}
