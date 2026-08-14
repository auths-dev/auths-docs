export type Tour = Readonly<{
  page: string;
  diagram: Readonly<{ nodes: readonly string[]; text: string }>;
  invariants: readonly string[];
  failures: readonly Readonly<{ trigger: string; result: string; response: string }>[];
  useWhen: string;
  avoidWhen: string;
  related: readonly string[];
}>;

const identity = /^[a-z0-9.-]+\/[1-9][0-9]*$/;

function text(value: unknown, label: string, maximum = 500): string {
  if (typeof value !== "string" || value.length === 0 || value.length > maximum) throw new TypeError(`${label} is invalid`);
  return value;
}

function record(value: unknown, label: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw new TypeError(`${label} is invalid`);
  return value as Record<string, unknown>;
}

export function parseTour(input: unknown): Tour {
  const value = record(input, "tour");
  if (Object.keys(value).sort().join() !== "avoidWhen,diagram,failures,invariants,page,related,useWhen") throw new TypeError("tour fields are invalid");
  const page = text(value.page, "tour page", 128);
  if (!identity.test(page)) throw new TypeError("tour page identity is invalid");
  const diagram = record(value.diagram, "tour diagram");
  if (Object.keys(diagram).sort().join() !== "nodes,text" || !Array.isArray(diagram.nodes) || diagram.nodes.length < 3 || diagram.nodes.length > 7) throw new TypeError("tour diagram is invalid");
  if (!Array.isArray(value.invariants) || value.invariants.length < 3 || value.invariants.length > 8) throw new TypeError("tour invariants are invalid");
  if (!Array.isArray(value.failures) || value.failures.length < 3 || value.failures.length > 8) throw new TypeError("tour failures are invalid");
  if (!Array.isArray(value.related) || value.related.length < 1 || !value.related.every((id) => typeof id === "string" && identity.test(id))) throw new TypeError("tour related pages are invalid");
  return Object.freeze({
    page,
    diagram: Object.freeze({ nodes: Object.freeze(diagram.nodes.map((node) => text(node, "diagram node", 120))), text: text(diagram.text, "diagram text", 1_000) }),
    invariants: Object.freeze(value.invariants.map((item) => text(item, "tour invariant"))),
    failures: Object.freeze(value.failures.map((input) => {
      const failure = record(input, "tour failure");
      if (Object.keys(failure).sort().join() !== "response,result,trigger") throw new TypeError("tour failure fields are invalid");
      return Object.freeze({ trigger: text(failure.trigger, "failure trigger", 240), result: text(failure.result, "failure result", 240), response: text(failure.response, "failure response", 500) });
    })),
    useWhen: text(value.useWhen, "tour use case"),
    avoidWhen: text(value.avoidWhen, "tour exclusion"),
    related: Object.freeze([...value.related] as string[]),
  });
}
