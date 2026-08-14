"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  isSdkLanguage,
  sdkLanguageEvent,
  sdkLanguageStorageKey,
  type SdkLanguage,
} from "../lib/sdk-languages";

type Snippet = {
  label: string;
  language: SdkLanguage;
  code: string;
};

export function CodeGroup({ snippets, filename }: { snippets: Snippet[]; filename?: string }) {
  const available = useMemo(() => snippets.map((snippet) => snippet.language), [snippets]);
  const [selected, setSelected] = useState<SdkLanguage>(snippets[0]?.language ?? "typescript");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(sdkLanguageStorageKey);
    const hydrationTimer = isSdkLanguage(stored) && available.includes(stored)
      ? window.setTimeout(() => setSelected(stored), 0)
      : null;

    const sync = (event: Event) => {
      const language = (event as CustomEvent<SdkLanguage>).detail;
      if (available.includes(language)) setSelected(language);
    };
    window.addEventListener(sdkLanguageEvent, sync);
    return () => {
      if (hydrationTimer !== null) window.clearTimeout(hydrationTimer);
      window.removeEventListener(sdkLanguageEvent, sync);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, [available]);

  const snippet = snippets.find((item) => item.language === selected) ?? snippets[0];

  function choose(language: SdkLanguage) {
    setSelected(language);
    window.localStorage.setItem(sdkLanguageStorageKey, language);
    window.dispatchEvent(new CustomEvent(sdkLanguageEvent, { detail: language }));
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
