"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** Entrega el idioma del panel a los Client Components (lo decide el root layout leyendo la cookie). */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** Idioma actual dentro de un Client Component. */
export function useLocale(): Locale {
  return useContext(LocaleContext);
}
