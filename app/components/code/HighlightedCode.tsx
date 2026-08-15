import { Highlight } from "prism-react-renderer";
import type { HighlightLanguage } from "../../lib/code-blocks";
import { authsCodeTheme } from "../../lib/code-theme";

export function HighlightedCode({
  code,
  explained = false,
  language,
  purpose,
  variant = "source",
}: {
  code: string;
  explained?: boolean;
  language: HighlightLanguage;
  purpose?: "raw-reference" | "tutorial-step";
  variant?: "result" | "source";
}) {
  return (
    <Highlight code={code.trimEnd()} language={language} theme={authsCodeTheme}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={`${className} code-block-${variant}`}
          data-code-explained={explained ? "true" : undefined}
          data-code-purpose={purpose}
          style={style}
        >
          <code>
            {tokens.map((line, lineIndex) => (
              <span key={lineIndex} {...getLineProps({ line, className: "code-block-line" })}>
                {line.map((token, tokenIndex) => (
                  <span key={tokenIndex} {...getTokenProps({ token })} />
                ))}
              </span>
            ))}
          </code>
        </pre>
      )}
    </Highlight>
  );
}
