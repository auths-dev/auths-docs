"use client";

import { useEffect, useMemo, useState } from "react";
import {
  isSdkLanguage,
  sdkLanguageEvent,
  sdkLanguageStorageKey,
  type SdkLanguage,
} from "../lib/sdk-languages";
import { CodeBlock } from "./code";

type Snippet = {
  label: string;
  language: SdkLanguage;
  code: string;
};

export function CodeGroup({
  snippets,
  filename,
  isBash = false,
}: {
  snippets: Snippet[];
  filename?: string;
  isBash?: boolean;
}) {
  const available = useMemo(() => snippets.map((snippet) => snippet.language), [snippets]);
  const [selected, setSelected] = useState<SdkLanguage>(snippets[0]?.language ?? "typescript");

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
    };
  }, [available]);

  const snippet = snippets.find((item) => item.language === selected) ?? snippets[0];

  function choose(language: SdkLanguage) {
    setSelected(language);
    window.localStorage.setItem(sdkLanguageStorageKey, language);
    window.dispatchEvent(new CustomEvent(sdkLanguageEvent, { detail: language }));
  }

  if (!snippet) return null;

  return (
    <CodeBlock
      code={snippet.code}
      isBash={isBash}
      label={filename}
      language={snippet.language}
      languageControl={(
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
      )}
    />
  );
}

export type { Snippet };
