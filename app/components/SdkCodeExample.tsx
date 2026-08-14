"use client";

import { useRef, useState } from "react";
import type { SdkLanguage } from "../lib/sdk-languages";
import { SdkLanguageSelector } from "./SdkLanguageSelector";

export function SdkCodeExample({
  examples,
  label,
  language,
  onLanguageChange,
  result,
}: {
  examples: Record<SdkLanguage, string>;
  label: string;
  language: SdkLanguage;
  onLanguageChange: (language: SdkLanguage) => void;
  result?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const code = examples[language];

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="sdk-code-example">
      <SdkLanguageSelector language={language} onChange={onLanguageChange} />
      <div className="sdk-code-head">
        <span>{label}</span>
        <button aria-label={`Copy ${label} example`} onClick={copy} type="button">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre><code>{code}</code></pre>
      {result && (
        <div className="sdk-code-result">
          <span>RESULT</span>
          <pre><code>{result}</code></pre>
        </div>
      )}
    </div>
  );
}
