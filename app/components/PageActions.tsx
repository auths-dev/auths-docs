"use client";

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
        <span aria-hidden="true">›</span>
        {copied ? "Copied" : "Copy for LLM"}
      </button>
      <a href={source} target="_blank" rel="noreferrer">
        <span aria-hidden="true">›</span>
        View as Markdown
      </a>
    </div>
  );
}
