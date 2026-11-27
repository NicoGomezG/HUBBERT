"use client";

import { ChileFlag } from "@/components/ui/ChileFlag";
import { UsaFlag } from "@/components/ui/UsaFlag";
import { getDictionary, localePath, persistLocale, type Locale } from "@/lib/i18n";

/** Bandera que representa a cada idioma. */
export function LocaleFlag({ locale, className }: { locale: Locale; className?: string }) {
  return locale === "es" ? <ChileFlag className={className} /> : <UsaFlag className={className} />;
}

/**
 * Enlace al otro idioma en las páginas públicas, con la bandera del idioma al que se cambia.
 * Guarda la elección en la cookie para que el panel abra en ese idioma después del login.
 * Es un <a> normal (no <Link>) porque cada idioma tiene su propio root layout.
 */
export function LanguageSwitch({ locale, variant = "pill" }: { locale: Locale; variant?: "pill" | "link" }) {
  const other: Locale = locale === "es" ? "en" : "es";
  const t = getDictionary(locale).langSwitch;
  const href = localePath(other);
  const onClick = () => persistLocale(other);

  if (variant === "link") {
    return (
      <a
        href={href}
        hrefLang={other}
        lang={other}
        onClick={onClick}
        className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-50"
      >
        <LocaleFlag locale={other} className="h-3 w-auto" />
        {t.label}
      </a>
    );
  }

  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      onClick={onClick}
      aria-label={t.aria}
      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur transition-colors hover:border-[#5865F2]/50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:text-zinc-50"
    >
      <LocaleFlag locale={other} className="h-3 w-auto" />
      {t.short}
    </a>
  );
}
