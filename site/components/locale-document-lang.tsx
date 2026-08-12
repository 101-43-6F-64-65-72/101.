"use client";

import { useEffect } from "react";
import type { Locale } from "@/content/locales/ui";

export function LocaleDocumentLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    return () => {
      document.documentElement.lang = "en";
    };
  }, [locale]);

  return null;
}
