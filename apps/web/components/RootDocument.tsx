import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { getDictionary, localePath, OG_LOCALE, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Metadata base de cada root layout (uno por idioma). */
export function buildRootMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).meta;
  const title = `${SITE_NAME} · ${t.title}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${SITE_NAME}` },
    description: t.description,
    applicationName: SITE_NAME,
    keywords: t.keywords,
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: Object.entries(OG_LOCALE)
        .filter(([l]) => l !== locale)
        .map(([, og]) => og),
      siteName: SITE_NAME,
      url: localePath(locale),
      title,
      description: t.description,
    },
    twitter: { card: "summary_large_image", title, description: t.description },
  };
}

/** `canonical` + `hreflang` para una página que existe en ambos idiomas. */
export function localizedAlternates(locale: Locale, path = "/"): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: {
      es: localePath("es", path),
      en: localePath("en", path),
      "x-default": localePath("es", path),
    },
  };
}

/** `<html>` + `<body>` compartidos por los root layouts de cada idioma. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
