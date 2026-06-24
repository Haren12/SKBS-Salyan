import React, { createContext, useContext, useState, useEffect } from "react";
import enData from "../locales/en/common.json";
import neData from "../locales/ne/common.json";

export type Language = "en" | "ne";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  // Try to load initial language from localStorage, default to 'en'
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("skbs_language");
      if (saved === "en" || saved === "ne") {
        return saved;
      }
    }
    return "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("skbs_language", lang);
      // Set html lang attribute
      document.documentElement.lang = lang;
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Dot-notation resolver
  const t = (key: string): string => {
    const dict = language === "en" ? enData : neData;
    const parts = key.split(".");
    let current: any = dict;

    for (const part of parts) {
      if (current && typeof current === "object" && part in current) {
        current = current[part];
      } else {
        // Fallback to English key if not found in current language
        let enFallback: any = enData;
        for (const fbPart of parts) {
          if (enFallback && typeof enFallback === "object" && fbPart in enFallback) {
            enFallback = enFallback[fbPart];
          } else {
            enFallback = key;
            break;
          }
        }
        return typeof enFallback === "string" ? enFallback : key;
      }
    }

    return typeof current === "string" ? current : key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}
