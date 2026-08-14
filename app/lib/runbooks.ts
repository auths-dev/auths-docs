import rawRunbooks from "../../content/runbooks.json" with { type: "json" };
import { parseRunbook } from "../../schemas/runbook.ts";

export const runbooks = Object.freeze(rawRunbooks.map(parseRunbook));
if (new Set(runbooks.map((runbook) => runbook.id)).size !== runbooks.length) throw new TypeError("duplicate runbook identity");
