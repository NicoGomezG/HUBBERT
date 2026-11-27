import { getDictionary, localePath, type Locale } from "@/lib/i18n";

/**
 * Enlace al otro idioma. Es un <a> normal (no <Link>) porque cada idioma tiene su
 * propio root layout y cruzar entre ellos siempre es una carga completa.
 */
export function LanguageSwitch({ locale, variant = "pill" }: { locale: Locale; variant?: "pill" | "link" }) {
  const other: Locale = locale === "es" ? "en" : "es";
  const t = getDictionary(locale).langSwitch;
  const href = localePath(other);

  if (variant === "link") {
    return (
      <a href={href} hrefLang={other} lang={other} className="hover:text-zinc-900 dark:hover:text-zinc-50">
        {t.label}
      </a>
    );
  }

  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={t.aria}
      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur transition-colors hover:border-[#5865F2]/50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:text-zinc-50"
    >
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      {t.short}
    </a>
  );
}
