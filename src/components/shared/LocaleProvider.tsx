"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale, UiData } from "@/types";

interface LocaleContextValue {
  locale: Locale;
  ui: UiData;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ locale, ui, children }: LocaleContextValue & { children: ReactNode }) {
  return <LocaleContext.Provider value={{ locale, ui }}>{children}</LocaleContext.Provider>;
}

export function useLocaleContext(): LocaleContextValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocaleContext must be used inside <LocaleProvider>");
  return value;
}
