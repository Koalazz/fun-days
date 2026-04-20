"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Locale = "en" | "zh" | "da";

export interface Translations {
  navDestinations: string;
  heroTagline: string;
  heroCta: string;
  journeyLabel: string;
  journeyHeading: string;
  backToGlobe: string;
  gallery: string;
  footer: (year: number) => string;
}

const translations: Record<Locale, Translations> = {
  en: {
    navDestinations: "Destinations",
    heroTagline: "A Travel Journal",
    heroCta: "chasing the pins.",
    journeyLabel: "The Journey",
    journeyHeading: "Places I've been",
    backToGlobe: "← Back to globe",
    gallery: "Gallery",
    footer: (y) => `Fun Days © ${y} — All adventures are real.`,
  },
  zh: {
    navDestinations: "目的地",
    heroTagline: "旅行日记",
    heroCta: "追寻足迹",
    journeyLabel: "旅程",
    journeyHeading: "我走过的地方",
    backToGlobe: "← 返回地球仪",
    gallery: "相册",
    footer: (y) => `趣日 © ${y} — 每一段旅途都是真实的。`,
  },
  da: {
    navDestinations: "Destinationer",
    heroTagline: "En Rejsedagbog",
    heroCta: "følger sporene.",
    journeyLabel: "Rejsen",
    journeyHeading: "Steder jeg har besøgt",
    backToGlobe: "← Tilbage til globus",
    gallery: "Galleri",
    footer: (y) => `Fun Days © ${y} — Alle eventyr er ægte.`,
  },
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = localStorage.getItem("locale") as Locale | null;
    if (stored && stored in translations) setLocaleState(stored);
  }, []);

  function setLocale(l: Locale) {
    setLocaleState(l);
    localStorage.setItem("locale", l);
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
