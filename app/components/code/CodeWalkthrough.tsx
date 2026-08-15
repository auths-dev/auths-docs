"use client";

import type { SdkLanguage } from "../../lib/sdk-languages";
import { CodeBlock } from "./CodeBlock";
import { SdkLanguageTabs, useSynchronizedSdkLanguage } from "./SdkLanguageControl";

export type CodeWalkthroughStep = Readonly<{
  id: string;
  title: string;
  description: string;
  code: string;
  startLine: number;
  endLine: number;
}>;

export type CodeWalkthroughLanguage = Readonly<{
  language: SdkLanguage;
  label: string;
  steps: readonly CodeWalkthroughStep[];
}>;

export function CodeWalkthrough({ walkthroughs }: { walkthroughs: readonly CodeWalkthroughLanguage[] }) {
  const options = walkthroughs.map(({ label, language }) => ({ label, language }));
  const [selected, choose] = useSynchronizedSdkLanguage(options);
  const walkthrough = walkthroughs.find((candidate) => candidate.language === selected) ?? walkthroughs[0];
  if (!walkthrough) return null;

  return (
    <div className="code-walkthrough" data-code-walkthrough={walkthrough.language}>
      {options.length > 1 && (
        <div className="code-walkthrough-language">
          <span>SDK language</span>
          <SdkLanguageTabs onSelect={choose} options={options} selected={walkthrough.language} />
        </div>
      )}
      <ol>
        {walkthrough.steps.map((step, index) => (
          <li className="code-walkthrough-step" key={step.id}>
            <header>
              <span>Step {index + 1}</span>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </header>
            <CodeBlock
              code={step.code}
              codePurpose="tutorial-step"
              explained
              label={step.startLine === step.endLine ? `Line ${step.startLine}` : `Lines ${step.startLine}–${step.endLine}`}
              language={walkthrough.language}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
