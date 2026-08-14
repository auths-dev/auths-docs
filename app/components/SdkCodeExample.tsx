import type { ResultLanguage } from "../lib/code-blocks";
import type { SdkLanguage } from "../lib/sdk-languages";
import { CodeBlock, CodeBlockWithResult } from "./code";
import { SdkLanguageSelector } from "./SdkLanguageSelector";

export function SdkCodeExample({
  examples,
  isBash = false,
  label,
  language,
  onLanguageChange,
  result,
  resultLanguage = "json",
}: {
  examples: Record<SdkLanguage, string>;
  isBash?: boolean;
  label: string;
  language: SdkLanguage;
  onLanguageChange: (language: SdkLanguage) => void;
  result?: string;
  resultLanguage?: ResultLanguage;
}) {
  const code = examples[language];
  const languageControl = <SdkLanguageSelector language={language} onChange={onLanguageChange} />;

  if (result) {
    return (
      <CodeBlockWithResult
        className="sdk-code-example"
        code={code}
        isBash={isBash}
        label={label}
        language={language}
        languageControl={languageControl}
        result={result}
        resultLanguage={resultLanguage}
      />
    );
  }

  return (
    <CodeBlock
      className="sdk-code-example"
      code={code}
      isBash={isBash}
      label={label}
      language={language}
      languageControl={languageControl}
    />
  );
}
