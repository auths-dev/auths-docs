"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Effect = "in-process" | "service" | "provider" | "evidence";
type Actor = "person" | "workload" | "agent" | "organization";
type Trust = "raw-key" | "oidc" | "spiffe" | "application";
type Authority = "direct" | "delegated" | "approved-plan" | "verification";
type State = "none" | "replay" | "recovery";
type Custody = "development" | "application" | "kms-hsm";
type Posture = "evaluation" | "self-hosted" | "integration-author";

type Choice = Readonly<{ effect: Effect; actor: Actor; trust: Trust; authority: Authority; state: State; custody: Custody; posture: Posture }>;

const initial: Choice = { effect: "in-process", actor: "person", trust: "raw-key", authority: "direct", state: "replay", custody: "development", posture: "evaluation" };

function recommendation(choice: Choice): Readonly<{ path: string; title: string; reasons: readonly string[] }> {
  if (choice.authority === "verification" || choice.effect === "evidence") return { path: "/get-started/paths/verification", title: "Verify without executing", reasons: ["You need an inert verification result", "No provider credential or lifecycle mutation is required"] };
  if (choice.actor === "organization") return { path: "/get-started/paths/cross-company", title: "Authorize across companies", reasons: ["Independent organizations keep separate identity systems", "Portable authority and receipts cross the boundary"] };
  if (choice.actor === "agent" || choice.authority === "delegated" || choice.authority === "approved-plan") return { path: "/get-started/paths/agent", title: "Delegate one action to an agent", reasons: ["The actor needs attenuated authority", "Credentials remain behind a closed gateway"] };
  if (choice.effect !== "in-process" || choice.state === "recovery" || choice.custody === "kms-hsm" || choice.posture === "self-hosted") return { path: "/get-started/paths/runtime", title: "Protect a service effect", reasons: ["The effect crosses a service or provider boundary", "Durable state and operational recovery are part of the path"] };
  return { path: "/get-started/paths/application", title: "Protect one local effect", reasons: ["The effect can remain in process", "Development custody and local replay protection are enough to begin"] };
}

const fields = [
  { key: "effect", label: "Where is the effect?", options: [["in-process", "In process"], ["service", "Remote service"], ["provider", "Cloud/provider"], ["evidence", "No effect—verify only"]] },
  { key: "actor", label: "Who acts?", options: [["person", "Person"], ["workload", "Workload"], ["agent", "Agent"], ["organization", "Another organization"]] },
  { key: "trust", label: "Trust source", options: [["raw-key", "Application key"], ["oidc", "OAuth/OIDC"], ["spiffe", "SPIFFE"], ["application", "Application resolver"]] },
  { key: "authority", label: "Authority shape", options: [["direct", "Direct"], ["delegated", "Delegated"], ["approved-plan", "Approved plan"], ["verification", "Verification only"]] },
  { key: "state", label: "State requirement", options: [["none", "No lifecycle state"], ["replay", "Replay/use state"], ["recovery", "Durable recovery"]] },
  { key: "custody", label: "Signer custody", options: [["development", "Development signer"], ["application", "Application signer"], ["kms-hsm", "KMS/HSM"]] },
  { key: "posture", label: "Operating posture", options: [["evaluation", "Evaluation"], ["self-hosted", "Self-hosted production"], ["integration-author", "Integration author"]] },
] as const;

export function IntegrationChooser() {
  const [choice, setChoice] = useState<Choice>(initial);
  const result = useMemo(() => recommendation(choice), [choice]);
  return (
    <div className="integration-chooser">
      <div className="chooser-fields">
        {fields.map((field) => <label key={field.key}><span>{field.label}</span><select value={choice[field.key]} onChange={(event) => setChoice((current) => ({ ...current, [field.key]: event.target.value } as Choice))}>{field.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>)}
      </div>
      <aside className="chooser-result" aria-live="polite">
        <span>Recommended path</span>
        <h2>{result.title}</h2>
        <ul>{result.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
        <Link className="button button-primary" href={result.path}>Open this path <span aria-hidden="true">→</span></Link>
        <small>No credentials or authority are collected or created.</small>
      </aside>
    </div>
  );
}
