declare const bashSnippetBrand: unique symbol;

export type BashSnippet = string & { readonly [bashSnippetBrand]: true };

export function parseBashSnippet(source: string): BashSnippet {
  const lines = source.trim().split("\n");
  if (lines.length < 2) throw new TypeError("Bash snippets must span multiple lines");
  if (lines.some((line) => /(?:&&|;\s*$)/u.test(line) && !line.trimStart().startsWith("#"))) {
    throw new TypeError("Bash snippets must place each command on its own line");
  }
  return `${lines.join("\n")}\n` as BashSnippet;
}
