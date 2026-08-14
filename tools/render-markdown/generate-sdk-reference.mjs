import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import contract from "../../contracts/product-contract.fixture.json" with { type: "json" };
import { sdkInstallCommands } from "../../app/lib/sdk-languages.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const output = path.join(root, "public", "reference", "sdk");
await mkdir(path.join(output, "sections"), { recursive: true });

const introduction = [
  "# SDK reference",
  "",
  "Create, delegate, execute, resume, and verify precise authority through Rust, TypeScript, or Python.",
  "",
  "## Install",
  "",
  ...Object.entries(sdkInstallCommands).flatMap(([language, command]) => [`### ${language}`, "", "```bash", command, "```", ""]),
].join("\n");
await writeFile(path.join(output, "sections", "introduction.md"), `${introduction}\n`);

const complete = [introduction];
for (const operation of contract.operations) {
  const section = operation.id.split(".").at(-1).split("/")[0];
  const markdown = [
    `# ${section[0].toUpperCase()}${section.slice(1)}`,
    "",
    `Generated operation: \`${operation.id}\`.`,
    "",
    `This section is resolved from product contract \`${contract.digest}\`.`,
    "",
  ].join("\n");
  await writeFile(path.join(output, "sections", `${section}.md`), `${markdown}\n`);
  complete.push(markdown);
}
await writeFile(`${output}.md`, `${complete.join("\n\n---\n\n")}\n`);
