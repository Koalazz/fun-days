"use client";

import { useLanguage, type Locale } from "@/lib/i18n";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
  { code: "da", label: "DA" },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      {LOCALES.map(({ code, label }, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && (
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "0.6rem" }}>|</span>
          )}
          <button
            onClick={() => setLocale(code)}
            className="text-xs tracking-wide transition-colors duration-200 cursor-pointer"
            style={{
              color: locale === code ? "var(--color-text)" : "var(--color-text-muted)",
              fontWeight: locale === code ? 600 : 400,
              background: "none",
              border: "none",
              padding: "2px 4px",
            }}
          >
            {label}
          </button>
        </span>
      ))}
    </div>
  );
}
