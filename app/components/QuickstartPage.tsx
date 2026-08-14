"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Quickstart } from "../lib/quickstarts";
import { isSdkLanguage, sdkLanguageEvent, sdkLanguageStorageKey, type SdkLanguage } from "../lib/sdk-languages";
import { CodeBlock, CodeBlockWithResult } from "./code";
import { PageActions } from "./PageActions";
import { SdkLanguageSelector } from "./SdkLanguageSelector";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function QuickstartPage({ quickstart }: { quickstart: Quickstart }) {
  const [language, setLanguage] = useState<SdkLanguage>("typescript");
  useEffect(() => {
    const stored = window.localStorage.getItem(sdkLanguageStorageKey);
    const hydrationTimer = isSdkLanguage(stored) ? window.setTimeout(() => setLanguage(stored), 0) : null;
    const sync = (event: Event) => setLanguage((event as CustomEvent<SdkLanguage>).detail);
    window.addEventListener(sdkLanguageEvent, sync);
    return () => {
      if (hydrationTimer !== null) window.clearTimeout(hydrationTimer);
      window.removeEventListener(sdkLanguageEvent, sync);
    };
  }, []);
  function choose(next: SdkLanguage) {
    setLanguage(next);
    window.localStorage.setItem(sdkLanguageStorageKey, next);
    window.dispatchEvent(new CustomEvent(sdkLanguageEvent, { detail: next }));
  }
  const result = JSON.stringify({ scenario: quickstart.id, kind: quickstart.success, effect: quickstart.effect }, null, 2);
  const failure = JSON.stringify({ scenario: quickstart.id, kind: "denied", code: quickstart.failure, providerReached: false }, null, 2);
  return <div className="site-frame quickstart-site">
    <SiteHeader compact />
    <main className="quickstart-page">
      <header className="editorial-hero quickstart-hero">
        <p className="kicker">Quickstart · {quickstart.minutes} minutes</p>
        <h1>{quickstart.title}</h1>
        <p>{quickstart.description}</p>
        <PageActions source={`/get-started/quickstarts/${quickstart.slug}.md`} />
        <div className="quickstart-meta"><span>Scenario <code>{quickstart.id}</code></span><span>Rust-owned semantics</span><Link href={`/downloads/quickstarts/${quickstart.slug}.json`} download>Download exact project ↓</Link></div>
      </header>
      <div className="quickstart-language"><span>Use one language for every step</span><SdkLanguageSelector language={language} onChange={choose} /></div>
      <div className="quickstart-steps">
        <section id="prerequisites"><div><b>01</b><p className="kicker">Prerequisites</p><h2>Start from a clean consumer</h2><p>Use a supported runtime and keep all provider credentials behind the application-owned gateway.</p></div><CodeBlock code={quickstart.sources.install[language]} isBash label="Install" language={language} /></section>
        <section id="compose"><div><b>02</b><p className="kicker">Compose</p><h2>Name the exact boundary</h2><p><strong>Allowed:</strong> {quickstart.permitted}.</p><p><strong>Prohibited:</strong> {quickstart.prohibited}.</p></div><div className="quickstart-boundary"><span>Identity</span><span>Authority</span><span>Closed gateway</span><span>Effect</span></div></section>
        <section id="execute"><div><b>03</b><p className="kicker">Execute</p><h2>Perform the permitted effect</h2><p>The selected SDK reaches the same native semantic decision and returns a closed outcome.</p></div><CodeBlockWithResult code={quickstart.sources.execute[language]} label="Permitted path" language={language} result={result} /></section>
        <section id="fail-closed"><div><b>04</b><p className="kicker">Break safely</p><h2>Try the prohibited variant</h2><p>The provider remains untouched. The stable denial explains which invariant rejected the request.</p></div><CodeBlockWithResult code={quickstart.sources.failure[language]} label="Adversarial path" language={language} result={failure} /></section>
        <section id="next"><div><b>05</b><p className="kicker">Continue</p><h2>Move from proof to your architecture</h2><p>Keep this scenario as a conformance fixture while you replace development adapters one boundary at a time.</p><div className="quickstart-links"><Link href="/developers/testing">Test more failures →</Link><Link href="/operations">Operate the runtime →</Link></div></div></section>
      </div>
    </main>
    <SiteFooter />
  </div>;
}
