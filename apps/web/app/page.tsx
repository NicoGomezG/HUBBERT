import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { ChileFlag } from "@/components/ui/ChileFlag";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MERCADOPAGO_URL } from "@/lib/donations";
import { DISCORD_INVITE_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SUGGESTIONS_DISCORD_URL } from "@/lib/site";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const STEPS = [
  { title: "Conecta tu Discord", description: "Inicia sesión con tu cuenta de Discord, sin crear contraseñas nuevas." },
  { title: "Invita a Hubbert", description: "Elige el servidor que administras y agrega el bot en un par de clics." },
  { title: "Configura a tu pinta", description: "Activa los módulos que quieras desde el panel y listo." },
];

/** Botones destacados (donar / sugerencias): sólidos, con ícono y sombra de color para que llamen la atención. */
const CTA_BASE =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl";
const CTA_STYLES = {
  donate: `${CTA_BASE} bg-gradient-to-r from-rose-500 to-pink-600 shadow-rose-500/30 hover:from-rose-600 hover:to-pink-700 hover:shadow-rose-500/40`,
  suggest: `${CTA_BASE} bg-[#5865F2] shadow-[#5865F2]/30 hover:bg-[#4752C4] hover:shadow-[#5865F2]/40`,
} as const;
const CTA_ICONS: Record<keyof typeof CTA_STYLES, IconName> = { donate: "donaciones", suggest: "sugerencias" };

type FaqLink = { label: string; href: string; variant: keyof typeof CTA_STYLES };

const FAQ: { q: string; a: string; highlight?: boolean; links?: FaqLink[] }[] = [
  {
    q: "¿Hubbert es gratis?",
    a: "Sí, todas las funciones son gratis. Si te gusta el proyecto puedes apoyarlo con una donación, pero no es obligatorio.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "No. Todo se configura desde el panel web con formularios y vista previa; no hay que escribir comandos ni código.",
  },
  {
    q: "¿Qué permisos necesito?",
    a: "Tienes que tener permiso de administrar el servidor en Discord para poder configurarlo desde el panel.",
  },
  {
    q: "¿Hubbert está en español?",
    a: "Sí. Hubbert está hecho en Chile, completamente en español y pensado para comunidades hispanohablantes.",
  },
  {
    q: "¿Puedo aportar al proyecto?",
    a: "¡Claro! Puedes apoyar con una donación para mantener los servidores, o dejar tus ideas y sugerencias en nuestro servidor de Discord. Todo aporte ayuda a que Hubbert siga creciendo.",
    highlight: true,
    links: [
      { label: "Donar con Mercado Pago", href: MERCADOPAGO_URL, variant: "donate" },
      { label: "Sugerencias en Discord", href: SUGGESTIONS_DISCORD_URL, variant: "suggest" },
    ],
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "CommunicationApplication",
      operatingSystem: "Discord",
      inLanguage: "es",
      offers: { "@type": "Offer", price: "0", priceCurrency: "CLP" },
      countryOfOrigin: { "@type": "Country", name: "Chile" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const CARD = "rounded-xl border border-zinc-200 bg-white/70 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/60";

export default async function Home() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/servers");
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-50 dark:bg-black">
      <div aria-hidden className="app-backdrop" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />

      <main className="relative flex flex-1 flex-col items-center gap-20 px-4 py-16 sm:px-8 sm:py-24">
        {/* Hero */}
        <section className="flex w-full max-w-xl flex-col items-center gap-5 text-center">
          <Image src="/logo.png" alt="Logo de Hubbert" width={80} height={80} priority />
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300">
            <ChileFlag className="h-3 w-auto" />
            Bot de Discord hecho en Chile
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            Hubbert, el bot de Discord para tu comunidad
          </h1>
          <p className="text-base text-zinc-500 dark:text-zinc-400">
            Embeds, bienvenidas, cumpleaños, recordatorios, roles y tickets. Todo gratis, en español y configurable
            desde un panel web.
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 rounded-md bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4752C4]"
            >
              Conectar con Discord
            </Link>
            <a
              href={DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-md border border-zinc-300 bg-white/70 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-white dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Únete a la comunidad
            </a>
            <a
              href={MERCADOPAGO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={CTA_STYLES.donate}
            >
              <Icon name="donaciones" />
              Donar
            </a>
          </div>
        </section>

        {/* Funciones */}
        <section aria-labelledby="funciones" className="flex w-full max-w-5xl flex-col gap-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <h2 id="funciones" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Todo lo que tu servidor necesita
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Así se ve en Discord. Y todo se configura desde el panel web, sin comandos ni código.
            </p>
          </div>
          <FeatureShowcase />
        </section>

        {/* Cómo funciona */}
        <section aria-labelledby="como-funciona" className="flex w-full max-w-5xl flex-col gap-6">
          <h2 id="como-funciona" className="text-center text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Empieza en tres pasos
          </h2>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className={`${CARD} flex flex-col gap-2 p-5`}>
                <span className="text-xs font-semibold text-[#5865F2]">Paso {i + 1}</span>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{s.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{s.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Preguntas frecuentes */}
        <section aria-labelledby="faq" className="flex w-full max-w-3xl flex-col gap-6">
          <h2 id="faq" className="text-center text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Preguntas frecuentes
          </h2>
          <div className="flex flex-col gap-3">
            {FAQ.map(({ q, a, highlight, links }) => (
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
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">¿Listo para probar Hubbert?</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Conecta tu cuenta y configura tu servidor en minutos.</p>
          <Link
            href="/login"
            className="rounded-md bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4752C4]"
          >
            Conectar con Discord
          </Link>
        </section>
      </main>

      <footer className="relative border-t border-zinc-200 px-4 py-6 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
          <span>© {new Date().getFullYear()} Hubbert</span>
          <span className="inline-flex items-center gap-2">
            Hecho en Chile con cariño <ChileFlag />
          </span>
          <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-50">
            Servidor de soporte
          </a>
        </div>
      </footer>
    </div>
  );
}
