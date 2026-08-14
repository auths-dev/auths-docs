"use client";

import { useEffect, useRef, useState } from "react";
import { PageActions } from "./PageActions";

type Language = "rust" | "typescript" | "python";

type Library = {
  language: Language;
  label: string;
  install: string;
};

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
  examples: Record<Language, string>;
  result: string;
};

const storageKey = "auths-docs-language";
const languageEvent = "auths-docs-language-change";

const libraries: Library[] = [
  { language: "rust", label: "Rust", install: "cargo add auths-sdk" },
  { language: "typescript", label: "TypeScript", install: "npm install @auths-dev/sdk" },
  { language: "python", label: "Python", install: "python -m pip install auths" },
];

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
      python: `proof = auths.verify(receipt=receipt, trust=trust) \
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
  },
];

export function ApiReference() {
  const [language, setLanguage] = useState<Language>("typescript");
  const [activeSection, setActiveSection] = useState("introduction");
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey) as Language | null;
    const hydrationTimer = stored && libraries.some((library) => library.language === stored)
      ? window.setTimeout(() => setLanguage(stored), 0)
      : null;
    const sync = (event: Event) => setLanguage((event as CustomEvent<Language>).detail);
    window.addEventListener(languageEvent, sync);
    return () => {
      if (hydrationTimer !== null) window.clearTimeout(hydrationTimer);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      window.removeEventListener(languageEvent, sync);
    };
  }, []);

  useEffect(() => {
    const observed = Array.from(document.querySelectorAll<HTMLElement>("[data-api-section]"));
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

  function chooseLanguage(next: Language) {
    setLanguage(next);
    window.localStorage.setItem(storageKey, next);
    window.dispatchEvent(new CustomEvent(languageEvent, { detail: next }));
  }

  async function copyCode(id: string, code: string) {
    await navigator.clipboard.writeText(code);
    setCopied(id);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(null), 1600);
  }

  const library = libraries.find((candidate) => candidate.language === language) ?? libraries[1];
  const matches = (label: string) => label.toLowerCase().includes(query.trim().toLowerCase());

  return (
    <div
      className={[
        "api-reference-shell",
        navCollapsed ? "api-nav-collapsed" : "",
        mobileOpen ? "api-nav-mobile-open" : "",
      ].filter(Boolean).join(" ")}
    >
      <aside className="api-reference-nav" aria-label="API reference navigation">
        <div className="api-nav-head">
          <strong>API reference</strong>
          <button
            aria-label="Collapse API navigation"
            onClick={() => {
              setNavCollapsed(true);
              setMobileOpen(false);
            }}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
        </div>
        <label className="api-nav-search">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Filter API reference"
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
        className="api-nav-restore"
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
        API navigation
      </button>

      <main className="api-reference-main">
        <section className="api-reference-section api-introduction" id="introduction" data-api-section>
          <div className="api-copy-column">
            <p className="api-version">AUTHs SDK · 1.0.0-rc.1</p>
            <h1>API Reference</h1>
            <p className="api-lede">
              Create, delegate, execute, and verify precise authority using the same semantics from Rust, TypeScript, or Python.
            </p>
            <PageActions source="/api.md" />
            <div className="api-note">
              <strong>One semantic core</strong>
              <p>The language changes. The meaning of authority does not.</p>
            </div>
          </div>
          <div className="api-code-column">
            <div className="api-code-sticky api-install-card">
              <div className="api-base-url">
                <span>PACKAGE</span>
                <code>auths</code>
              </div>
              <div className="api-library-picker">
                <span>Client Libraries</span>
                <div role="tablist" aria-label="Choose client library">
                  {libraries.map((candidate) => (
                    <button
                      aria-selected={candidate.language === language}
                      className={candidate.language === language ? "active" : ""}
                      key={candidate.language}
                      onClick={() => chooseLanguage(candidate.language)}
                      role="tab"
                      type="button"
                    >
                      {candidate.label}
                    </button>
                  ))}
                </div>
              </div>
              <CodeSurface
                code={library.install}
                copied={copied === "install"}
                label="Install"
                onCopy={() => copyCode("install", library.install)}
              />
            </div>
          </div>
        </section>

        {sections.map((section) => (
          <section className="api-reference-section" id={section.id} data-api-section key={section.id}>
            <div className="api-copy-column">
              <div className="api-operation"><span>{section.operation}</span><code>auths.{section.operation}()</code></div>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              <div className="api-parameters">
                <h3>Parameters</h3>
                {section.parameters.map((parameter) => (
                  <div className="api-parameter" key={parameter.name}>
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
            <div className="api-code-column">
              <div className="api-code-sticky">
                <CodeSurface
                  code={section.examples[language]}
                  copied={copied === section.id}
                  label={`${section.operation} · ${library.label}`}
                  onCopy={() => copyCode(section.id, section.examples[language])}
                />
                <div className="api-response">
                  <span>RESULT</span>
                  <pre><code>{section.result}</code></pre>
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

function CodeSurface({ code, copied, label, onCopy }: { code: string; copied: boolean; label: string; onCopy: () => void }) {
  return (
    <div className="api-code-surface">
      <div className="api-code-head">
        <span>{label}</span>
        <button aria-label={`Copy ${label} example`} onClick={onCopy} type="button">{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}
