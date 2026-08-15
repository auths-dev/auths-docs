import type { SdkLanguage } from "./sdk-languages";

export type HighlightLanguage = "bash" | "json" | "plain" | SdkLanguage;
export type ResultLanguage = "bash" | "json" | "text" | SdkLanguage;

export function resolveSourceLanguage(language: SdkLanguage, isBash = false): HighlightLanguage {
  return isBash ? "bash" : language;
}

export function resolveResultLanguage(language: ResultLanguage = "json"): HighlightLanguage {
  return language === "text" ? "plain" : language;
}
