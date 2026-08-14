"use client";

import { ClipboardIcon } from "@phosphor-icons/react/Clipboard";
import { MarkdownLogoIcon } from "@phosphor-icons/react/MarkdownLogo";
import { useRef, useState } from "react";

export function SectionActions({ source, title }: { source: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copyForAgent() {
    const response = await fetch(source);
    if (!response.ok) return;
    const markdown = await response.text();
    const payload = [`# Task context: ${title}`, "", "Use the following canonical Auths documentation section. Do not infer APIs absent from it.", "", markdown].join("\n");
    await navigator.clipboard.writeText(payload.slice(0, 48_000));
    setCopied(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), 1600);
  }

  return <div className="page-actions section-actions" aria-label={`${title} actions`}>
    <button onClick={copyForAgent} type="button"><ClipboardIcon aria-hidden="true" size={17} />{copied ? "Copied" : "Copy section for LLM"}</button>
    <a href={source} target="_blank" rel="noreferrer"><MarkdownLogoIcon aria-hidden="true" size={17} />View section as Markdown</a>
  </div>;
}
