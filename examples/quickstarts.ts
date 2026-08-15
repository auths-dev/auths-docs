import type { SdkLanguage } from "../app/lib/sdk-languages.ts";

export type QuickstartDefinition = Readonly<{
  id: `auths.scenario.${string}/${number}`;
  slug: string;
  title: string;
  description: string;
  minutes: number;
  effect: string;
  permitted: string;
  prohibited: string;
  success: string;
  failure: string;
  next: readonly string[];
}>;

export const quickstartDefinitions: readonly QuickstartDefinition[] = Object.freeze([
  {
    id: "auths.scenario.local-rest-effect/1",
    slug: "local-rest-effect",
    title: "Protect one REST effect locally",
    description: "Complete one exact REST-shaped effect and prove that changed application bytes fail closed.",
    minutes: 8,
    effect: "publish_report",
    permitted: "Publish report weekly",
    prohibited: "Publish report monthly",
    success: "completed",
    failure: "action_mismatch",
    next: ["auths.page.operations.runtime/1", "auths.page.reference.sdk/1"],
  },
  {
    id: "auths.scenario.runtime-effect/1",
    slug: "runtime-effect",
    title: "Execute through the open runtime",
    description: "Send one sealed command through the HTTPS runtime and prove that exact replay is denied.",
    minutes: 12,
    effect: "publish_report",
    permitted: "Request report weekly once",
    prohibited: "Replay request report weekly",
    success: "completed",
    failure: "exact_replay",
    next: ["auths.page.operations.runtime/1", "auths.page.reference.runtime-api/1"],
  },
  {
    id: "auths.scenario.agent-delegation/1",
    slug: "agent-delegation",
    title: "Delegate one tool to an agent",
    description: "Give an agent one narrow tool and prove it cannot widen itself into a second tool.",
    minutes: 12,
    effect: "publish_report",
    permitted: "Agent publishes one report",
    prohibited: "Agent deletes a report",
    success: "completed",
    failure: "authority_widening",
    next: ["auths.page.agents/1", "auths.page.authority/1"],
  },
  {
    id: "auths.scenario.approved-plan/1",
    slug: "approved-plan",
    title: "Run one approved plan",
    description: "Bind approval to an exact ordered plan and prove that replacing a member invalidates it.",
    minutes: 18,
    effect: "quarantine_then_rotate",
    permitted: "Quarantine service, then rotate token",
    prohibited: "Replace rotate token with delete service",
    success: "completed",
    failure: "approval_substitution",
    next: ["auths.page.tour.approval-bound-plans/1", "auths.page.operations.runtime/1"],
  },
  {
    id: "auths.scenario.offline-verification/1",
    slug: "offline-verification",
    title: "Verify authority offline",
    description: "Verify proof and receipt bytes locally and prove that the wrong trusted context is denied.",
    minutes: 7,
    effect: "verify_receipt",
    permitted: "Verify with the committed trusted context",
    prohibited: "Verify under an unrelated trust root",
    success: "authorized",
    failure: "untrusted_context",
    next: ["auths.page.tour.receipts-disclosure/1", "auths.page.reference.sdk/1"],
  },
  {
    id: "auths.scenario.recovery/1",
    slug: "recovery",
    title: "Resume uncertain execution safely",
    description: "Resume one opaque execution reference and prove that a fresh retry cannot repeat the effect.",
    minutes: 15,
    effect: "rotate_token",
    permitted: "Resume the original execution reference",
    prohibited: "Create a fresh retry after provider uncertainty",
    success: "completed",
    failure: "fresh_retry_prohibited",
    next: ["auths.page.tour.execution-lifecycle/1", "auths.page.operations.runtime/1"],
  },
  {
    id: "auths.scenario.identity-swap/1",
    slug: "identity-swap",
    title: "Swap identity suites without changing authority",
    description: "Run the same authority workflow with two suites and prove that a mislabelled suite fails verification.",
    minutes: 14,
    effect: "publish_report",
    permitted: "Verify Ed25519 and P-256 projections",
    prohibited: "Label Ed25519 material as P-256",
    success: "authorized",
    failure: "suite_mismatch",
    next: ["auths.page.identity-trust/1", "auths.page.reference.sdk/1"],
  },
]);

function install(language: SdkLanguage): string {
  if (language === "rust") return "cargo add auths-sdk";
  if (language === "typescript") return "npm install @auths-dev/sdk";
  return "python -m pip install auths";
}

function execute(definition: QuickstartDefinition, language: SdkLanguage): string {
  if (language === "rust") return `let action = profile.action("${definition.effect}", canonical_input)?;
let outcome = verifier.authorize(&proof, &action, &trusted_context)?;
assert_eq!(outcome.kind(), "${definition.success}");`;
  if (language === "typescript") return `const action = mcp.callTool({
  name: "${definition.effect}",
  arguments: canonicalInput,
});
const outcome = await auths.execute({ action, provider });
if (outcome.kind !== "${definition.success}") throw new Error(outcome.kind);`;
  return `action = mcp.call_tool(
    name="${definition.effect}",
    arguments=canonical_input,
)
outcome = await auths.execute(action=action, provider=provider)
if outcome.kind != "${definition.success}":
    raise RuntimeError(outcome.kind)`;
}

function failClosed(definition: QuickstartDefinition, language: SdkLanguage): string {
  if (language === "rust") return `let denied = verifier.authorize(&proof, &prohibited_action, &trusted_context)?;
assert_eq!(denied.code(), "${definition.failure}");`;
  if (language === "typescript") return `const denied = await auths.execute({ action: prohibitedAction, provider });
if (denied.kind !== "denied" || denied.code !== "${definition.failure}") {
  throw new Error("effect did not fail closed");
}`;
  return `denied = await auths.execute(action=prohibited_action, provider=provider)
if denied.kind != "denied" or denied.code != "${definition.failure}":
    raise RuntimeError("effect did not fail closed")`;
}

export function quickstartSources(definition: QuickstartDefinition): Readonly<Record<"install" | "execute" | "failure", Readonly<Record<SdkLanguage, string>>>> {
  return Object.freeze({
    install: Object.freeze({ rust: install("rust"), typescript: install("typescript"), python: install("python") }),
    execute: Object.freeze({ rust: execute(definition, "rust"), typescript: execute(definition, "typescript"), python: execute(definition, "python") }),
    failure: Object.freeze({ rust: failClosed(definition, "rust"), typescript: failClosed(definition, "typescript"), python: failClosed(definition, "python") }),
  });
}
