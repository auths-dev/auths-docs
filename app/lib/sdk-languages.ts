import { parseBashSnippet, type BashSnippet } from "./bash-snippets.ts";

export type SdkLanguage = "rust" | "typescript" | "python";

export type SdkLibrary = {
  language: SdkLanguage;
  label: string;
  install: BashSnippet;
};

export const sdkInstallCommands: Readonly<Record<SdkLanguage, BashSnippet>> = {
  rust: parseBashSnippet(`# Install the Rust SDK
cargo add auths-sdk`),
  typescript: parseBashSnippet(`# Install the TypeScript SDK
npm install @auths-dev/sdk`),
  python: parseBashSnippet(`# Install the Python SDK
python -m pip install auths`),
};

export const sdkLibraries: SdkLibrary[] = [
  { language: "rust", label: "Rust", install: sdkInstallCommands.rust },
  { language: "typescript", label: "TypeScript", install: sdkInstallCommands.typescript },
  { language: "python", label: "Python", install: sdkInstallCommands.python },
];

export const sdkLanguageStorageKey = "auths-docs-language";
export const sdkLanguageEvent = "auths-docs-language-change";

export function isSdkLanguage(value: string | null): value is SdkLanguage {
  return sdkLibraries.some((library) => library.language === value);
}
