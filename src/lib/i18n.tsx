"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_LANG, dictionaries, type Dictionary, type Lang } from "@/locales";

const STORAGE_KEY = "preferredLanguage";

interface I18nValue {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
}

const I18nContext = createContext<I18nValue | null>(null);

// Versões antigas do site salvavam "BR" / "EN".
function parseStoredLang(value: string | null): Lang | null {
  if (!value) return null;
  const normalized = value.toLowerCase();
  if (normalized === "pt" || normalized === "br") return "pt";
  if (normalized === "en") return "en";
  return null;
}

function detectLang(): Lang {
  try {
    const stored = parseStoredLang(localStorage.getItem(STORAGE_KEY));
    if (stored) return stored;
  } catch {
    // localStorage pode estar bloqueado (aba anônima); usa o idioma do navegador.
  }
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return languages.some((l) => l?.toLowerCase().startsWith("pt")) ? "pt" : "en";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    setLangState(detectLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = dictionaries[lang].meta.htmlLang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // A preferência é só conveniência; sem storage o site funciona igual.
    }
  }, []);

  return (
    <I18nContext.Provider value={{ lang, t: dictionaries[lang], setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
