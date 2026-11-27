import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { LanguageSwitch } from "@/components/home/LanguageSwitch";
import { ChileFlag } from "@/components/ui/ChileFlag";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MERCADOPAGO_URL } from "@/lib/donations";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { DISCORD_INVITE_URL, SITE_NAME, SITE_URL, SUGGESTIONS_DISCORD_URL } from "@/lib/site";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/** Botones destacados (donar / sugerencias): sólidos, con ícono y sombra de color para que llamen la atención. */
const CTA_BASE =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl";
const CTA_STYLES = {
  donate: `${CTA_BASE} bg-gradient-to-r from-rose-500 to-pink-600 shadow-rose-500/30 hover:from-rose-600 hover:to-pink-700 hover:shadow-rose-500/40`,
  suggest: `${CTA_BASE} bg-[#5865F2] shadow-[#5865F2]/30 hover:bg-[#4752C4] hover:shadow-[#5865F2]/40`,
} as const;
const CTA_ICONS: Record<keyof typeof CTA_STYLES, IconName> = { donate: "donaciones", suggest: "sugerencias" };

type FaqLink = { label: string; href: string; variant: keyof typeof CTA_STYLES };
type FaqItem = { q: string; a: string; highlight?: boolean; links?: FaqLink[] };

const CARD = "rounded-xl border border-zinc-200 bg-white/70 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/60";

export async function HomePage({ locale }: { locale: Locale }) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/servers");
  }

  const t = getDictionary(locale);
  const loginHref = localePath(locale, "/login");

  const faq: FaqItem[] = [
    ...t.faq.items,
    {
      ...t.faq.contribute,
      highlight: true,
      links: [
        { label: t.faq.donateLink, href: MERCADOPAGO_URL, variant: "donate" },
        { label: t.faq.suggestLink, href: SUGGESTIONS_DISCORD_URL, variant: "suggest" },
      ],
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        url: `${SITE_URL}${localePath(locale)}`.replace(/\/$/, ""),
        description: t.meta.description,
        applicationCategory: "CommunicationApplication",
        operatingSystem: "Discord",
        inLanguage: locale,
        offers: { "@type": "Offer", price: "0", priceCurrency: t.meta.priceCurrency },
        countryOfOrigin: { "@type": "Country", name: "Chile" },
      },
      {
        "@type": "FAQPage",
        inLanguage: locale,
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-50 dark:bg-black">
      <div aria-hidden className="app-backdrop" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="absolute right-4 top-4 z-10 sm:right-8 sm:top-6">
        <LanguageSwitch locale={locale} />
      </div>

      <main className="relative flex flex-1 flex-col items-center gap-20 px-4 py-16 sm:px-8 sm:py-24">
        {/* Hero */}
        <section className="flex w-full max-w-xl flex-col items-center gap-5 text-center">
          <Image src="/logo.png" alt={t.hero.logoAlt} width={80} height={80} priority />
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300">
            <ChileFlag className="h-3 w-auto" />
            {t.hero.badge}
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {t.hero.title}
          </h1>
          <p className="text-base text-zinc-500 dark:text-zinc-400">{t.hero.subtitle}</p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={loginHref}
              className="flex items-center justify-center gap-2 rounded-md bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4752C4]"
            >
              {t.hero.connect}
            </Link>
            <a
              href={DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-md border border-zinc-300 bg-white/70 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-white dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {t.hero.community}
            </a>
            <a href={MERCADOPAGO_URL} target="_blank" rel="noopener noreferrer" className={CTA_STYLES.donate}>
              <Icon name="donaciones" />
              {t.hero.donate}
            </a>
          </div>
        </section>

        {/* Funciones */}
        <section aria-labelledby="funciones" className="flex w-full max-w-5xl flex-col gap-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <h2 id="funciones" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              {t.features.title}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.features.subtitle}</p>
          </div>
          <FeatureShowcase locale={locale} />
        </section>

        {/* Cómo funciona */}
        <section aria-labelledby="como-funciona" className="flex w-full max-w-5xl flex-col gap-6">
          <h2 id="como-funciona" className="text-center text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            {t.steps.title}
          </h2>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {t.steps.items.map((s, i) => (
              <li key={s.title} className={`${CARD} flex flex-col gap-2 p-5`}>
                <span className="text-xs font-semibold text-[#5865F2]">
                  {t.steps.step} {i + 1}
                </span>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{s.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{s.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Preguntas frecuentes */}
        <section aria-labelledby="faq" className="flex w-full max-w-3xl flex-col gap-6">
          <h2 id="faq" className="text-center text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            {t.faq.title}
          </h2>
          <div className="flex flex-col gap-3">
            {faq.map(({ q, a, highlight, links }) => (
              <details
                key={q}
                open={highlight}
                className={
                  highlight
                    ? "group rounded-xl border-2 border-rose-300 bg-gradient-to-br from-rose-50/90 to-indigo-50/90 p-5 shadow-lg shadow-rose-500/10 backdrop-blur-xl dark:border-rose-800/70 dark:from-rose-950/40 dark:to-indigo-950/40"
                    : `${CARD} group p-5`
                }
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {q}
                  <span aria-hidden className="text-zinc-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className={`mt-3 text-sm ${highlight ? "text-zinc-600 dark:text-zinc-300" : "text-zinc-500 dark:text-zinc-400"}`}>{a}</p>
                {links && (
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    {links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={CTA_STYLES[l.variant]}>
                        <Icon name={CTA_ICONS[l.variant]} />
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </details>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <section className={`${CARD} flex w-full max-w-3xl flex-col items-center gap-4 p-8 text-center`}>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">{t.cta.title}</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.cta.subtitle}</p>
          <Link
            href={loginHref}
            className="rounded-md bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4752C4]"
          >
            {t.cta.button}
          </Link>
        </section>
      </main>

      <footer className="relative border-t border-zinc-200 px-4 py-6 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
          <span>© {new Date().getFullYear()} Hubbert</span>
          <span className="inline-flex items-center gap-2">
            {t.footer.madeIn} <ChileFlag />
          </span>
          <div className="flex items-center gap-4">
            <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-50">
              {t.footer.support}
            </a>
            <LanguageSwitch locale={locale} variant="link" />
          </div>
        </div>
      </footer>
    </div>
  );
}
