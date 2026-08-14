"use client";

import { useEffect, useState } from "react";
import {
  isSdkLanguage,
  sdkLanguageEvent,
  sdkLanguageStorageKey,
  sdkInstallCommands,
  type SdkLanguage,
} from "../lib/sdk-languages";
import { PageActions } from "./PageActions";
import { ReferenceShell, type ReferenceNavGroup } from "./ReferenceShell";
import { SdkCodeExample } from "./SdkCodeExample";
import { TestedExample } from "./TestedExample";
import { SectionActions } from "./SectionActions";

type Parameter = {
  name: string;
  requirement: "required" | "optional";
  type: string;
  description: string;
};

export type ReferenceSection = {
  id: string;
  navLabel: string;
  operation: string;
  title: string;
  description: string;
  symbols: Record<SdkLanguage, string>;
  parameters: Parameter[];
  examples: Record<SdkLanguage, string>;
  result: string;
  scenario: `auths.scenario.${string}/${number}`;
};

export const sdkReferenceSections: readonly ReferenceSection[] = [
  {
    id: "create",
    navLabel: "Open a session",
    operation: "create",
    title: "Open an Auths session",
    description:
      "Start from explicit authority and an explicit integration. TypeScript and Python expose the product session; Rust exposes the native authoring and verifier components beneath that boundary.",
    symbols: {
      rust: "TrustedContextBuilder::new",
      typescript: "development.createAuths",
      python: "development.create_auths",
    },
    parameters: [
      { name: "authority", requirement: "required", type: "profile authority", description: "The exact profile-owned boundary the session may exercise." },
      { name: "integration", requirement: "required", type: "development | production", description: "The explicit runtime, custody, state, and trust composition." },
    ],
    examples: {
      rust: `let context = TrustedContextBuilder::new(
    configuration,
    composition,
    trust_anchors,
    assurance_policy,
)?.build()?;

let verifier = Verifier::self_contained(context)?;`,
      typescript: `import { development } from "@auths-dev/sdk/integrations";
import { mcp } from "@auths-dev/sdk/profiles";

await using auths = await development.createAuths({
  authority: mcp.allowTools(["publish_report"]),
});`,
      python: `from auths.integrations import development
from auths.profiles import mcp

async with development.create_auths(
    authority=mcp.allow_tools(["publish_report"]),
) as auths:
    ...`,
    },
    result: `{
  "kind": "session",
  "profile": "auths.mcp/1",
  "authority": "publish_report"
}`,
    scenario: "auths.scenario.rest-effect/1",
  },
  {
    id: "delegate",
    navLabel: "Delegate authority",
    operation: "delegate",
    title: "Delegate narrower authority",
    description:
      "Pass a strict subset of authority to another actor. A delegate can receive fewer uses, an earlier expiry, or a narrower action—but never more power than its parent grants.",
    symbols: {
      rust: "auths_author::plan_child_grant",
      typescript: "Auths.delegate",
      python: "Auths.delegate",
    },
    parameters: [
      { name: "authority", requirement: "required", type: "Authority", description: "The parent authority being attenuated." },
      { name: "name", requirement: "optional", type: "string", description: "A bounded label for the delegated agent." },
      { name: "expires", requirement: "optional", type: "duration", description: "An expiry no later than the parent authority." },
    ],
    examples: {
      rust: `let child = plan_child_grant(
    parent.statement(),
    narrower_request,
)?;`,
      typescript: `await using agent = await auths.delegate({
  authority: mcp.allowTools(["publish_report"]),
  name: "report-agent",
  expiresInSeconds: 300,
});`,
      python: `agent = await auths.delegate(
    authority=mcp.allow_tools(["publish_report"]),
    name="report-agent",
    expires_in_seconds=300,
)`,
    },
    result: `{
  "kind": "authority",
  "parent": "32a681d1…81ce",
  "depth": 1,
  "uses": 1,
  "commitment": "a912f765…0c42"
}`,
    scenario: "auths.scenario.delegation/1",
  },
  {
    id: "execute",
    navLabel: "Execute an effect",
    operation: "execute",
    title: "Execute through a closed gateway",
    description:
      "Authorize the exact command, reserve its bounded use, and submit it through an application-owned gateway. The result preserves denied, indeterminate, recoverable, and completed outcomes.",
    symbols: {
      rust: "ProofExchangeService::submit_action",
      typescript: "Auths.execute",
      python: "Auths.execute",
    },
    parameters: [
      { name: "action", requirement: "required", type: "Action", description: "The effect requested from the gateway." },
      { name: "provider", requirement: "required", type: "closed provider", description: "Application-owned access to provider credentials." },
      { name: "requestId", requirement: "optional", type: "string", description: "Stable identity for observation, exact replay, and resume." },
    ],
    examples: {
      rust: `let outcome = service
    .submit_action(&peer, submission)
    .await?;`,
      typescript: `const outcome = await auths.execute({
  action: mcp.callTool({
    name: "publish_report",
    arguments: { report: "weekly" },
  }),
  provider,
  requestId: "report:weekly:1",
});`,
      python: `outcome = await auths.execute(
    action=mcp.call_tool(
        name="publish_report",
        arguments={"report": "weekly"},
    ),
    provider=provider,
    request_id="report:weekly:1",
)`,
    },
    result: `{
  "kind": "completed",
  "receiptId": "rcpt_018f2e",
  "usesConsumed": 1,
  "observedAt": "2026-08-14T17:31:12Z"
}`,
    scenario: "auths.scenario.rest-effect/1",
  },
  {
    id: "resume",
    navLabel: "Resume an execution",
    operation: "resume",
    title: "Resume without repeating the effect",
    description:
      "Continue the exact recoverable execution represented by an SDK-minted reference. Resume preserves the original authority, command, reservation, and provider observation.",
    symbols: {
      rust: "McpSession::resume",
      typescript: "Auths.resume",
      python: "Auths.resume",
    },
    parameters: [
      { name: "reference", requirement: "required", type: "ExecutionReference", description: "Opaque reference minted for the original recoverable execution." },
      { name: "provider", requirement: "required", type: "closed provider", description: "The same closed provider boundary used by the original execution." },
    ],
    examples: {
      rust: `let outcome = session.resume(
    reference,
    state,
    provider,
).await?;`,
      typescript: `const outcome = await auths.resume({
  reference,
  provider,
});`,
      python: `outcome = await auths.resume(
    reference=reference,
    provider=provider,
)`,
    },
    result: `{
  "kind": "completed",
  "receiptId": "rcpt_018f2e",
  "resumed": true
}`,
    scenario: "auths.scenario.rest-effect/1",
  },
  {
    id: "verify",
    navLabel: "Verify authority",
    operation: "verify",
    title: "Verify the proof locally",
    description:
      "Verify a proof, canonical action, and explicit trust context without executing an effect or treating transport success as authority.",
    symbols: {
      rust: "Verifier::verify",
      typescript: "loadVerifier",
      python: "auths.verify.verify",
    },
    parameters: [
      { name: "proof", requirement: "required", type: "Proof", description: "The signed authority proof to evaluate." },
      { name: "action", requirement: "required", type: "Action", description: "The exact canonical operation and resource requested." },
      { name: "context", requirement: "required", type: "TrustedContext", description: "Accepted roots, verification material, and identity evidence." },
    ],
    examples: {
      rust: `let result = verifier.verify(
    &proof,
    &canonical_action,
    &request,
    &profile,
)?;`,
      typescript: `import { loadVerifier } from "@auths-dev/sdk/verify";

const verifier = await loadVerifier();
const result = verifier.verify(proof, action, context);`,
      python: `from auths.verify import verify

result = verify(proof, action, context)`,
    },
    result: `{
  "kind": "authorized",
  "profile": "auths.mcp/1",
  "command": "publish_report"
}`,
    scenario: "auths.scenario.receipt-verification/1",
  },
];

export const sdkInstallExamples: Record<SdkLanguage, string> = sdkInstallCommands;

const navigationGroups: readonly ReferenceNavGroup[] = [
  {
    label: "OVERVIEW",
    items: [
      { id: "introduction", label: "Introduction" },
      { label: "Errors" },
      { label: "Outcomes" },
    ],
  },
  {
    label: "AUTHORITY",
    items: sdkReferenceSections.slice(0, 2).map((section) => ({ id: section.id, label: section.navLabel })),
  },
  {
    label: "EXECUTION",
    items: sdkReferenceSections.slice(2, 4).map((section) => ({ id: section.id, label: section.navLabel })),
  },
  {
    label: "VERIFICATION",
    items: sdkReferenceSections.slice(4).map((section) => ({ id: section.id, label: section.navLabel })),
  },
];

export function SdkReference() {
  const [language, setLanguage] = useState<SdkLanguage>("typescript");

  useEffect(() => {
    const stored = window.localStorage.getItem(sdkLanguageStorageKey);
    const hydrationTimer = isSdkLanguage(stored)
      ? window.setTimeout(() => setLanguage(stored), 0)
      : null;
    const sync = (event: Event) => setLanguage((event as CustomEvent<SdkLanguage>).detail);
    window.addEventListener(sdkLanguageEvent, sync);
    return () => {
      if (hydrationTimer !== null) window.clearTimeout(hydrationTimer);
      window.removeEventListener(sdkLanguageEvent, sync);
    };
  }, []);

  function chooseLanguage(next: SdkLanguage) {
    setLanguage(next);
    window.localStorage.setItem(sdkLanguageStorageKey, next);
    window.dispatchEvent(new CustomEvent(sdkLanguageEvent, { detail: next }));
  }

  return (
    <ReferenceShell filterLabel="Find an operation" groups={navigationGroups} title="SDK reference">
        <section className="sdk-reference-section sdk-introduction" id="introduction" data-reference-section>
          <div className="sdk-copy-column">
            <p className="sdk-version">AUTHS SDK · 1.0.0-rc.1</p>
            <h1>SDK Reference</h1>
            <p className="sdk-lede">
              Create, delegate, execute, resume, and verify precise authority. Each language panel names the actual installed symbol for that SDK surface.
            </p>
            <PageActions source="/reference/sdk/sections/introduction.md" />
            <div className="sdk-note">
              <strong>One semantic core</strong>
              <p>The language changes. The meaning of authority does not.</p>
            </div>
          </div>
          <div className="sdk-code-column">
            <div className="sdk-code-sticky">
              <p className="sdk-code-eyebrow">INSTALL THE SDK</p>
              <SdkCodeExample
                examples={sdkInstallExamples}
                isBash
                label="Install"
                language={language}
                onLanguageChange={chooseLanguage}
              />
            </div>
          </div>
        </section>

        {sdkReferenceSections.map((section) => (
          <section className="sdk-reference-section" id={section.id} data-reference-section key={section.id}>
            <div className="sdk-copy-column">
              <div className="sdk-operation"><span>{section.operation}</span><code>{section.symbols[language]}</code></div>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              <SectionActions source={`/reference/sdk/sections/${section.id}.md`} title={section.title} />
              <TestedExample scenario={section.scenario}>
                <span className="visually-hidden">Executable scenario {section.scenario}</span>
              </TestedExample>
              <div className="sdk-parameters">
                <h3>Parameters</h3>
                {section.parameters.map((parameter) => (
                  <div className="sdk-parameter" key={parameter.name}>
                    <div>
                      <code>{parameter.name}</code>
                      <span>{parameter.requirement}</span>
                      <small>{parameter.type}</small>
                    </div>
                    <p>{parameter.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="sdk-code-column">
              <div className="sdk-code-sticky">
                <SdkCodeExample
                  examples={section.examples}
                  label={section.operation}
                  language={language}
                  onLanguageChange={chooseLanguage}
                  result={section.result}
                />
              </div>
            </div>
          </section>
        ))}
    </ReferenceShell>
  );
}
