"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Language = "rust" | "typescript" | "python";

type Snippet = {
  label: string;
  language: Language;
  code: string;
};

const preferenceKey = "auths-docs-language";
const preferenceEvent = "auths-docs-language-change";

export function CodeGroup({ snippets, filename }: { snippets: Snippet[]; filename?: string }) {
  const available = useMemo(() => snippets.map((snippet) => snippet.language), [snippets]);
  const [selected, setSelected] = useState<Language>(snippets[0]?.language ?? "typescript");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(preferenceKey) as Language | null;
    const hydrationTimer = stored && available.includes(stored)
      ? window.setTimeout(() => setSelected(stored), 0)
      : null;

    const sync = (event: Event) => {
      const language = (event as CustomEvent<Language>).detail;
      if (available.includes(language)) setSelected(language);
    };
    window.addEventListener(preferenceEvent, sync);
    return () => {
      if (hydrationTimer !== null) window.clearTimeout(hydrationTimer);
      window.removeEventListener(preferenceEvent, sync);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, [available]);

  const snippet = snippets.find((item) => item.language === selected) ?? snippets[0];

  function choose(language: Language) {
    setSelected(language);
    window.localStorage.setItem(preferenceKey, language);
    window.dispatchEvent(new CustomEvent(preferenceEvent, { detail: language }));
  }

  async function copy() {
    if (!snippet) return;
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1600);
  }

  if (!snippet) return null;

  return (
    <div className="code-group">
      <div className="code-toolbar">
        <div className="language-tabs" role="tablist" aria-label="Choose SDK language">
          {snippets.map((item) => (
            <button
              aria-selected={item.language === snippet.language}
              className={item.language === snippet.language ? "active" : ""}
              key={item.language}
              onClick={() => choose(item.language)}
              role="tab"
              type="button"
            >
              <span className={`language-dot language-dot-${item.language}`} aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>
        <div className="code-actions">
          {filename && <code>{filename}</code>}
          <button onClick={copy} type="button" aria-label="Copy code">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
      <pre role="tabpanel" tabIndex={0}>
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
}

export type { Snippet };
