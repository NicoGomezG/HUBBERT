"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LocaleFlag } from "@/components/home/LanguageSwitch";
import { useLocale } from "@/components/LocaleProvider";
import { LOCALES, persistLocale, translations, type Locale } from "@/lib/i18n";

const TEXT = translations({
  es: { label: "Idioma", names: { es: "Español", en: "English" } },
  en: { label: "Language", names: { es: "Español", en: "English" } },
});

/** Selector de idioma del panel: guarda la cookie y vuelve a renderizar en el servidor. */
export function PanelLanguageSwitch() {
  const locale = useLocale();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const t = TEXT[locale];

  function change(next: Locale) {
    if (next === locale) return;
    persistLocale(next);
    startTransition(() => router.refresh());
  }

  return (
    <div
      role="radiogroup"
      aria-label={t.label}
      className={`flex rounded-lg border border-zinc-200 bg-white/70 p-0.5 dark:border-zinc-800 dark:bg-zinc-950/60 ${pending ? "opacity-60" : ""}`}
    >
      {LOCALES.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={active}
            lang={l}
            title={t.names[l]}
            disabled={pending}
            onClick={() => change(l)}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
              active
                ? "bg-zinc-900/[0.06] text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-50"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            }`}
          >
            <LocaleFlag locale={l} className="h-3 w-auto" />
            {t.names[l]}
          </button>
        );
      })}
    </div>
  );
}
