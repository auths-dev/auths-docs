"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { resolveSourceLanguage, type HighlightLanguage } from "../../lib/code-blocks";
import type { SdkLanguage } from "../../lib/sdk-languages";
import { HighlightedCode } from "./HighlightedCode";

export type CodeBlockProps = {
  className?: string;
  code: string;
  codePurpose?: "raw-reference" | "tutorial-step";
  explained?: boolean;
  isBash?: boolean;
  label?: string;
  language: SdkLanguage;
  languageControl?: ReactNode;
};

export type CodeBlockFrameProps = CodeBlockProps & {
  result?: {
    code: string;
    label: string;
    language: HighlightLanguage;
  };
};

export function CodeBlock(props: CodeBlockProps) {
  return <CodeBlockFrame {...props} />;
}

export function CodeBlockFrame({
  className,
  code,
  codePurpose,
  explained = false,
  isBash = false,
  label,
  language,
  languageControl,
  result,
}: CodeBlockFrameProps) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syntax = resolveSourceLanguage(language, isBash);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className={["code-group", "code-block", className].filter(Boolean).join(" ")}>
      <div className="code-toolbar">
        {languageControl ?? <span className="code-language-label">{syntax}</span>}
        <div className="code-actions">
          {label && <code>{label}</code>}
          <button onClick={copy} type="button" aria-label={`Copy ${label ?? syntax} code`}>
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
      <HighlightedCode code={code} explained={explained} language={syntax} purpose={codePurpose} />
      {result && (
        <div className="code-result-panel">
          <div className="code-result-label">
            <span>{result.label}</span>
            <code>{result.language}</code>
          </div>
          <HighlightedCode code={result.code} explained language={result.language} purpose="tutorial-step" variant="result" />
        </div>
      )}
    </div>
  );
}
