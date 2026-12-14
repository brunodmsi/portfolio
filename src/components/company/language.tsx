"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Language } from "./copy";

const LanguageContext = createContext<{
  lang: Language;
  setLang: (value: Language) => void;
} | null>(null);

export function CompanyLanguage({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("pt");

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  if (!language) throw new Error("CompanyLanguage is missing");
  return language;
}
