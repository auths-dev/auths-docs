"use client";

import type { SdkLanguage } from "../lib/sdk-languages";
import { CodeBlock } from "./code";
import { SdkLanguageTabs, useSynchronizedSdkLanguage } from "./code/SdkLanguageControl";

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
  const options = snippets.map(({ label, language }) => ({ label, language }));
  const [selected, choose] = useSynchronizedSdkLanguage(options);

  const snippet = snippets.find((item) => item.language === selected) ?? snippets[0];

  if (!snippet) return null;

  return (
    <CodeBlock
      code={snippet.code}
      isBash={isBash}
      label={filename}
      language={snippet.language}
      languageControl={<SdkLanguageTabs onSelect={choose} options={options} selected={snippet.language} />}
    />
  );
}

export type { Snippet };
