"use client";

import { mdiClipboardOutline, mdiLanguageMarkdownOutline } from "@mdi/js";
import { useRef, useState } from "react";
import { MdiIcon } from "./MdiIcon";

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
        <MdiIcon path={mdiClipboardOutline} />
        {copied ? "Copied" : "Copy for LLM"}
      </button>
      <a href={source} target="_blank" rel="noreferrer">
        <MdiIcon path={mdiLanguageMarkdownOutline} />
        View as Markdown
      </a>
    </div>
  );
}
