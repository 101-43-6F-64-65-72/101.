import { notFound } from "next/navigation";
import { LocaleDocumentLang } from "@/components/locale-document-lang";
import { locales, type Locale } from "@/content/locales/ui";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  return (
    <div lang={locale === "id" ? "id" : "en"}>
      <LocaleDocumentLang locale={locale as Locale} />
      {children}
    </div>
  );
}
