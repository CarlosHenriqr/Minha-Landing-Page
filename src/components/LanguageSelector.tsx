import type { Language } from "../i18n/contente";

type LanguageSelectorProps = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const languages = [
  {
    value: "pt",
    label: "PT",
    ariaLabel: "Alterar idioma para português",
  },
  {
    value: "en",
    label: "EN",
    ariaLabel: "Change language to English",
  },
  {
    value: "es",
    label: "ES",
    ariaLabel: "Cambiar idioma a español",
  },
] as const;

export function LanguageSelector({
  language,
  setLanguage,
}: LanguageSelectorProps) {
  return (
    <div
      className="hidden rounded-md border border-white/10 bg-white/[0.03] p-1 md:flex"
      aria-label="Seletor de idioma"
    >
      {languages.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-label={item.ariaLabel}
          aria-pressed={language === item.value}
          onClick={() => setLanguage(item.value)}
          className={`rounded px-3 py-1.5 font-mono text-xs font-semibold transition ${
            language === item.value
              ? "bg-cyan-300 text-slate-950"
              : "text-slate-400 hover:text-cyan-300"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}