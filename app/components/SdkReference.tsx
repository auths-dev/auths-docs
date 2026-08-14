"use client";

import { useEffect, useState } from "react";
import {
  isSdkLanguage,
  sdkLanguageEvent,
  sdkLanguageStorageKey,
  sdkLibraries,
  type SdkLanguage,
} from "../lib/sdk-languages";
import { PageActions } from "./PageActions";
import { SdkCodeExample } from "./SdkCodeExample";
import { TestedExample } from "./TestedExample";
import { SectionActions } from "./SectionActions";

type Parameter = {
  name: string;
  requirement: "required" | "optional";
  type: string;
  description: string;
};

type ReferenceSection = {
  id: string;
  navLabel: string;
  operation: string;
  title: string;
  description: string;
  parameters: Parameter[];
  examples: Record<SdkLanguage, string>;
  result: string;
  scenario: `auths.scenario.${string}/${number}`;
};

const sections: ReferenceSection[] = [
  {
    id: "create",
    navLabel: "Create authority",
    operation: "create",
    title: "Create exact authority",
    description:
      "Create bounded authority for one actor and one exact effect. The operation, resource, constraints, expiry, and use count become part of the signed commitment.",
    parameters: [
      { name: "actor", requirement: "required", type: "Identity", description: "The person or agent receiving authority." },
      { name: "action", requirement: "required", type: "Action", description: "The exact application effect that may occur." },
      { name: "uses", requirement: "optional", type: "positive integer", description: "Maximum successful executions. Defaults to one." },
      { name: "expiresIn", requirement: "optional", type: "duration", description: "How long the authority remains eligible." },
    ],
    examples: {
      rust: `let authority = auths.create(CreateAuthority {
    actor,
    action,
    uses: 1,
    expires_in: Duration::from_secs(600),
})?;`,
      typescript: `const authority = await auths.create({
  actor,
  action,
  uses: 1,
  expiresIn: "10m",
});`,
      python: `authority = auths.create(
    actor=actor,
    action=action,
    uses=1,
    expires_in="10m",
)`,
    },
    result: `{
  "kind": "authority",
  "uses": 1,
  "expiresAt": "2026-08-14T17:40:00Z",
  "commitment": "32a681d1…81ce"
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
    parameters: [
      { name: "authority", requirement: "required", type: "Authority", description: "The parent authority being attenuated." },
      { name: "to", requirement: "required", type: "Identity", description: "The person or agent receiving the child authority." },
      { name: "action", requirement: "optional", type: "Action", description: "A narrower action within the parent boundary." },
      { name: "uses", requirement: "optional", type: "positive integer", description: "A use count no greater than the parent remainder." },
    ],
    examples: {
      rust: `let child = auths.delegate(&authority, DelegateAuthority {
    to: remediation_agent,
    action: restart_service,
    uses: 1,
})?;`,
      typescript: `const child = await auths.delegate({
  authority,
  to: remediationAgent,
  action: restartService,
  uses: 1,
});`,
      python: `child = auths.delegate(
    authority=authority,
    to=remediation_agent,
    action=restart_service,
    uses=1,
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
    parameters: [
      { name: "authority", requirement: "required", type: "Authority", description: "Authority that covers the exact command." },
      { name: "action", requirement: "required", type: "Action", description: "The effect requested from the gateway." },
      { name: "gateway", requirement: "required", type: "Gateway", description: "Application-owned access to provider credentials." },
      { name: "idempotencyKey", requirement: "optional", type: "string", description: "Stable key for safe observation and resume." },
    ],
    examples: {
      rust: `let outcome = auths
    .execute(authority, action, gateway)
    .idempotency_key("incident-842:restart:1")
    .await?;`,
      typescript: `const outcome = await auths.execute({
  authority,
  action,
  gateway,
  idempotencyKey: "incident-842:restart:1",
});`,
      python: `outcome = await auths.execute(
    authority=authority,
    action=action,
    gateway=gateway,
    idempotency_key="incident-842:restart:1",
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
    id: "verify",
    navLabel: "Verify a receipt",
    operation: "verify",
    title: "Verify the proof locally",
    description:
      "Verify a receipt without executing an effect or trusting transport success. The default projection is bounded and inert: it answers what was authorized and what outcome was observed.",
    parameters: [
      { name: "receipt", requirement: "required", type: "Receipt", description: "The signed decision or execution receipt." },
      { name: "trust", requirement: "required", type: "TrustContext", description: "Accepted verification material and identity evidence." },
      { name: "disclosure", requirement: "optional", type: "summary | full", description: "Authorized projection returned to the caller." },
    ],
    examples: {
      rust: `let proof = auths.verify(receipt, trust)?
    .disclose(Disclosure::Summary)?;

assert_eq!(proof.outcome(), Outcome::Completed);`,
      typescript: `const proof = auths.verify({ receipt, trust })
  .disclose("summary");

assert.equal(proof.outcome, "completed");`,
      python: `proof = auths.verify(receipt=receipt, trust=trust) \\
    .disclose("summary")

assert proof.outcome == "completed"`,
    },
    result: `{
  "authorized": true,
  "outcome": "completed",
  "actor": "remediation-agent",
  "effect": "one exact action",
  "receiptId": "rcpt_018f2e"
}`,
    scenario: "auths.scenario.receipt-verification/1",
  },
];

const installExamples = Object.fromEntries(
  sdkLibraries.map((library) => [library.language, library.install]),
) as Record<SdkLanguage, string>;

export function SdkReference() {
  const [language, setLanguage] = useState<SdkLanguage>("typescript");
  const [activeSection, setActiveSection] = useState("introduction");
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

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

  useEffect(() => {
    const observed = Array.from(document.querySelectorAll<HTMLElement>("[data-sdk-section]"));
    const updateActiveSection = () => {
      const current = observed.reduce(
        (active, section) => section.getBoundingClientRect().top <= 220 ? section.id : active,
        observed[0]?.id ?? "introduction",
      );
      setActiveSection(current);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  function chooseLanguage(next: SdkLanguage) {
    setLanguage(next);
    window.localStorage.setItem(sdkLanguageStorageKey, next);
    window.dispatchEvent(new CustomEvent(sdkLanguageEvent, { detail: next }));
  }

  const matches = (label: string) => label.toLowerCase().includes(query.trim().toLowerCase());

  return (
    <div
      className={[
        "sdk-reference-shell",
        navCollapsed ? "sdk-nav-collapsed" : "",
        mobileOpen ? "sdk-nav-mobile-open" : "",
      ].filter(Boolean).join(" ")}
    >
      <aside className="sdk-reference-nav" aria-label="SDK reference navigation">
        <div className="sdk-nav-head">
          <strong>SDK reference</strong>
          <button
            aria-label="Collapse SDK navigation"
            onClick={() => {
              setNavCollapsed(true);
              setMobileOpen(false);
            }}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
        </div>
        <label className="sdk-nav-search">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Filter SDK reference"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find an operation"
            value={query}
          />
        </label>
        <p>OVERVIEW</p>
        {matches("Introduction") && <a className={activeSection === "introduction" ? "active" : ""} href="#introduction">Introduction</a>}
        {matches("Errors") && <span>Errors</span>}
        {matches("Outcomes") && <span>Outcomes</span>}
        <p>AUTHORITY</p>
        {sections.slice(0, 2).filter((section) => matches(section.navLabel)).map((section) => (
          <a className={activeSection === section.id ? "active" : ""} href={`#${section.id}`} key={section.id}>{section.navLabel}</a>
        ))}
        <p>EXECUTION</p>
        {matches("Execute an effect") && <a className={activeSection === "execute" ? "active" : ""} href="#execute">Execute an effect</a>}
        <p>RECEIPTS</p>
        {matches("Verify a receipt") && <a className={activeSection === "verify" ? "active" : ""} href="#verify">Verify a receipt</a>}
      </aside>

      <button
        aria-expanded={mobileOpen}
        className="sdk-nav-restore"
        onClick={() => {
          if (window.matchMedia("(max-width: 980px)").matches) {
            setMobileOpen((current) => !current);
          } else {
            setNavCollapsed(false);
            setMobileOpen(false);
          }
        }}
        type="button"
      >
        <span aria-hidden="true">☰</span>
        SDK navigation
      </button>

      <main className="sdk-reference-main">
        <section className="sdk-reference-section sdk-introduction" id="introduction" data-sdk-section>
          <div className="sdk-copy-column">
            <p className="sdk-version">AUTHS SDK · 1.0.0-rc.1</p>
            <h1>SDK Reference</h1>
            <p className="sdk-lede">
              Create, delegate, execute, and verify precise authority using the same semantics from Rust, TypeScript, or Python.
            </p>
            <PageActions source="/sdk/sections/introduction.md" />
            <div className="sdk-note">
              <strong>One semantic core</strong>
              <p>The language changes. The meaning of authority does not.</p>
            </div>
          </div>
          <div className="sdk-code-column">
            <div className="sdk-code-sticky">
              <p className="sdk-code-eyebrow">INSTALL THE SDK</p>
              <SdkCodeExample
                examples={installExamples}
                isBash
                label="Install"
                language={language}
                onLanguageChange={chooseLanguage}
              />
            </div>
          </div>
        </section>

        {sections.map((section) => (
          <section className="sdk-reference-section" id={section.id} data-sdk-section key={section.id}>
            <div className="sdk-copy-column">
              <div className="sdk-operation"><span>{section.operation}</span><code>auths.{section.operation}()</code></div>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              <SectionActions source={`/sdk/sections/${section.id}.md`} title={section.title} />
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
      </main>
    </div>
  );
}
