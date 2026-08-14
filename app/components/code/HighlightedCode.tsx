import { Highlight } from "prism-react-renderer";
import type { HighlightLanguage } from "../../lib/code-blocks";
import { authsCodeTheme } from "../../lib/code-theme";

export function HighlightedCode({
  code,
  language,
  variant = "source",
}: {
  code: string;
  language: HighlightLanguage;
  variant?: "result" | "source";
}) {
  return (
    <Highlight code={code.trimEnd()} language={language} theme={authsCodeTheme}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre className={`${className} code-block-${variant}`} style={style}>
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
