import { sdkLibraries, type SdkLanguage } from "../lib/sdk-languages";

export function SdkLanguageSelector({
  language,
  onChange,
}: {
  language: SdkLanguage;
  onChange: (language: SdkLanguage) => void;
}) {
  return (
    <div className="language-tabs sdk-language-selector" role="tablist" aria-label="Choose SDK language">
      {sdkLibraries.map((library) => (
        <button
          aria-selected={library.language === language}
          className={library.language === language ? "active" : ""}
          key={library.language}
          onClick={() => onChange(library.language)}
          role="tab"
          type="button"
        >
          <span className={`language-dot language-dot-${library.language}`} aria-hidden="true" />
          {library.label}
        </button>
      ))}
    </div>
  );
}
