export type Runbook = Readonly<{ id: string; title: string; severity: "high" | "critical"; stop: string; observe: string; recover: string; never: string }>;

export function parseRunbook(input: unknown): Runbook {
  if (typeof input !== "object" || input === null || Array.isArray(input)) throw new TypeError("runbook must be an object");
  const value = input as Record<string, unknown>;
  const expected = ["id", "never", "observe", "recover", "severity", "stop", "title"];
  if (Object.keys(value).sort().join("\0") !== expected.join("\0")) throw new TypeError("runbook fields are invalid");
  if (typeof value.id !== "string" || !/^[a-z0-9-]+$/.test(value.id)) throw new TypeError("runbook identity is invalid");
  if (value.severity !== "high" && value.severity !== "critical") throw new TypeError("runbook severity is invalid");
  for (const field of ["title", "stop", "observe", "recover", "never"] as const) if (typeof value[field] !== "string" || value[field].length < 8 || value[field].length > 320) throw new TypeError(`runbook ${field} is invalid`);
  return Object.freeze(value as Runbook);
}
