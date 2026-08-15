import { resolveResultLanguage, type ResultLanguage } from "../../lib/code-blocks";
import { CodeBlockFrame, type CodeBlockProps } from "./CodeBlock";

export type CodeBlockWithResultProps = CodeBlockProps & {
  result: string;
  resultLabel?: string;
  resultLanguage?: ResultLanguage;
};

export function CodeBlockWithResult({
  result,
  resultLabel = "RESULT",
  resultLanguage = "json",
  ...codeBlock
}: CodeBlockWithResultProps) {
  return (
    <CodeBlockFrame
      {...codeBlock}
      result={{
        code: result,
        label: resultLabel,
        language: resolveResultLanguage(resultLanguage),
      }}
    />
  );
}
