"use client";

import { ClipboardIcon } from "@phosphor-icons/react/Clipboard";
import { MarkdownLogoIcon } from "@phosphor-icons/react/MarkdownLogo";
import { useRef, useState } from "react";

export function PageActions({ source }: { source: string }) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copyMarkdown() {
    const response = await fetch(source);
    if (!response.ok) return;
    await navigator.clipboard.writeText(await response.text());
    setCopied(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="page-actions" aria-label="Page actions">
      <button onClick={copyMarkdown} type="button">
        <ClipboardIcon aria-hidden="true" size={18} weight="regular" />
        {copied ? "Copied" : "Copy for LLM"}
      </button>
      <a href={source} target="_blank" rel="noreferrer">
        <MarkdownLogoIcon aria-hidden="true" size={18} weight="regular" />
        View as Markdown
      </a>
    </div>
  );
}
