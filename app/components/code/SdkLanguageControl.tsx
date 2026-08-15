"use client";

import { useEffect, useState } from "react";
import {
  isSdkLanguage,
  sdkLanguageEvent,
  sdkLanguageStorageKey,
  type SdkLanguage,
} from "../../lib/sdk-languages";

export type LanguageOption = Readonly<{ label: string; language: SdkLanguage }>;

export function useSynchronizedSdkLanguage(options: readonly LanguageOption[]): readonly [SdkLanguage, (language: SdkLanguage) => void] {
  const available = options.map((option) => option.language);
  const availableKey = available.join(":");
  const fallback = available[0] ?? "typescript";
  const [selected, setSelected] = useState<SdkLanguage>(fallback);

  useEffect(() => {
    const supported = new Set<SdkLanguage>(availableKey.split(":").filter(isSdkLanguage));
    const stored = window.localStorage.getItem(sdkLanguageStorageKey);
    const hydrationTimer = isSdkLanguage(stored) && supported.has(stored)
      ? window.setTimeout(() => setSelected(stored), 0)
      : window.setTimeout(() => setSelected((current) => supported.has(current) ? current : fallback), 0);
    const sync = (event: Event) => {
      const language = (event as CustomEvent<SdkLanguage>).detail;
      if (supported.has(language)) setSelected(language);
    };
    window.addEventListener(sdkLanguageEvent, sync);
    return () => {
      window.clearTimeout(hydrationTimer);
      window.removeEventListener(sdkLanguageEvent, sync);
    };
  }, [availableKey, fallback]);

  function choose(language: SdkLanguage) {
    if (!available.includes(language)) return;
    setSelected(language);
    window.localStorage.setItem(sdkLanguageStorageKey, language);
    window.dispatchEvent(new CustomEvent(sdkLanguageEvent, { detail: language }));
  }

  return [selected, choose] as const;
}

export function SdkLanguageTabs({
  options,
  selected,
  onSelect,
}: {
  options: readonly LanguageOption[];
  selected: SdkLanguage;
  onSelect: (language: SdkLanguage) => void;
}) {
  return (
    <div className="language-tabs" role="tablist" aria-label="Choose SDK language">
      {options.map((option) => (
        <button
          aria-selected={option.language === selected}
          className={option.language === selected ? "active" : ""}
          key={option.language}
          onClick={() => onSelect(option.language)}
          role="tab"
          type="button"
        >
          <span className={`language-dot language-dot-${option.language}`} aria-hidden="true" />
          {option.label}
        </button>
      ))}
    </div>
  );
}
