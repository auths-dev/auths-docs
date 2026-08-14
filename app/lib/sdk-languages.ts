export type SdkLanguage = "rust" | "typescript" | "python";

export type SdkLibrary = {
  language: SdkLanguage;
  label: string;
  install: string;
};

export const sdkLibraries: SdkLibrary[] = [
  { language: "rust", label: "Rust", install: "cargo add auths-sdk" },
  { language: "typescript", label: "TypeScript", install: "npm install @auths-dev/sdk" },
  { language: "python", label: "Python", install: "python -m pip install auths" },
];

export const sdkLanguageStorageKey = "auths-docs-language";
export const sdkLanguageEvent = "auths-docs-language-change";

export function isSdkLanguage(value: string | null): value is SdkLanguage {
  return sdkLibraries.some((library) => library.language === value);
}
