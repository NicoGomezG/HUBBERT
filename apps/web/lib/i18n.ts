/**
 * Traducciones de las páginas públicas (home y login).
 * El español vive en la raíz del sitio (`/`) y el inglés bajo `/en`.
 */

export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

/** Prefijo de ruta de cada idioma: el español no lleva prefijo. */
export function localePath(locale: Locale, path = "/"): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Valor de `og:locale` / `inLanguage` para cada idioma. */
export const OG_LOCALE: Record<Locale, string> = { es: "es_CL", en: "en_US" };

/** Locale para `Intl` / `toLocaleDateString` en cada idioma. */
export const INTL_LOCALE: Record<Locale, string> = { es: "es-CL", en: "en-US" };

/** Cookie con el idioma elegido; la usa el panel (/servers), que no lleva prefijo de idioma en la URL. */
export const LOCALE_COOKIE = "hubbert_locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Guarda el idioma en la cookie (sólo navegador). Dura un año. */
export function persistLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Define textos en ambos idiomas, obligando a que el inglés tenga exactamente las mismas claves que el español.
 *
 *   const TEXT = translations({ es: { title: "Hola" }, en: { title: "Hello" } });
 *   const t = TEXT[locale];
 */
export function translations<T>(t: { es: T; en: NoInfer<T> }): Record<Locale, T> {
  return t;
}

const es = {
  meta: {
    title: "Bot de Discord gratis hecho en Chile",
    description:
      "Hubbert es un bot de Discord gratis y hecho en Chile: embeds personalizados, mensajes de bienvenida, cumpleaños automáticos, recordatorios, roles por reacción y tickets, todo desde un panel web.",
    keywords: [
      "bot de discord",
      "bot discord en español",
      "bot discord chile",
      "bot de cumpleaños discord",
      "embeds discord",
      "mensajes de bienvenida discord",
      "roles por reacción",
      "tickets discord",
      "recordatorios discord",
      "panel web discord",
    ],
    ogTagline: "El bot de Discord para tu comunidad, gratis y en español",
    ogMadeIn: "Hecho en Chile",
    priceCurrency: "CLP",
  },
  langSwitch: { label: "English", short: "EN", aria: "View this page in English" },
  hero: {
    logoAlt: "Logo de Hubbert",
    badge: "Bot de Discord hecho en Chile",
    title: "Hubbert, el bot de Discord para tu comunidad",
    subtitle:
      "Embeds, bienvenidas, cumpleaños, recordatorios, roles y tickets. Todo gratis, en español y configurable desde un panel web.",
    connect: "Conectar con Discord",
    community: "Únete a la comunidad",
    donate: "Donar",
  },
  features: {
    title: "Todo lo que tu servidor necesita",
    subtitle: "Así se ve en Discord. Y todo se configura desde el panel web, sin comandos ni código.",
  },
  steps: {
    title: "Empieza en tres pasos",
    step: "Paso",
    items: [
      { title: "Conecta tu Discord", description: "Inicia sesión con tu cuenta de Discord, sin crear contraseñas nuevas." },
      { title: "Invita a Hubbert", description: "Elige el servidor que administras y agrega el bot en un par de clics." },
      { title: "Configura a tu pinta", description: "Activa los módulos que quieras desde el panel y listo." },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    donateLink: "Donar con Mercado Pago",
    suggestLink: "Sugerencias en Discord",
    items: [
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
    ],
    contribute: {
      q: "¿Puedo aportar al proyecto?",
      a: "¡Claro! Puedes apoyar con una donación para mantener los servidores, o dejar tus ideas y sugerencias en nuestro servidor de Discord. Todo aporte ayuda a que Hubbert siga creciendo.",
    },
  },
  cta: {
    title: "¿Listo para probar Hubbert?",
    subtitle: "Conecta tu cuenta y configura tu servidor en minutos.",
    button: "Conectar con Discord",
  },
  footer: { madeIn: "Hecho en Chile con cariño", support: "Servidor de soporte" },
  showcase: {
    hintMobile: "Toca una función para ver cómo se ve",
    hintDesktop: "Elige una función para ver cómo se ve",
    tablist: "Funciones de Hubbert",
    prev: "Función anterior",
    next: "Siguiente",
    view: "Ver",
  },
  login: {
    title: "Iniciar sesión",
    description: "Inicia sesión para administrar los servidores donde tienes permisos.",
    button: "Continuar con Discord",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Free Discord bot made in Chile",
    description:
      "Hubbert is a free Discord bot made in Chile: custom embeds, welcome messages, automatic birthdays, reminders, reaction roles and tickets, all from a web dashboard.",
    keywords: [
      "discord bot",
      "free discord bot",
      "discord birthday bot",
      "discord embeds",
      "discord welcome messages",
      "reaction roles",
      "discord tickets",
      "discord reminders",
      "discord web dashboard",
    ],
    ogTagline: "The Discord bot for your community, free and easy to set up",
    ogMadeIn: "Made in Chile",
    priceCurrency: "USD",
  },
  langSwitch: { label: "Español", short: "ES", aria: "Ver esta página en español" },
  hero: {
    logoAlt: "Hubbert logo",
    badge: "Discord bot made in Chile",
    title: "Hubbert, the Discord bot for your community",
    subtitle:
      "Embeds, welcomes, birthdays, reminders, roles and tickets. All free and configurable from a web dashboard.",
    connect: "Connect with Discord",
    community: "Join the community",
    donate: "Donate",
  },
  features: {
    title: "Everything your server needs",
    subtitle: "This is how it looks in Discord. And everything is set up from the web dashboard, no commands or code.",
  },
  steps: {
    title: "Get started in three steps",
    step: "Step",
    items: [
      { title: "Connect your Discord", description: "Sign in with your Discord account, no new passwords needed." },
      { title: "Invite Hubbert", description: "Pick a server you manage and add the bot in a couple of clicks." },
      { title: "Make it yours", description: "Turn on the modules you want from the dashboard and you're done." },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    donateLink: "Donate with Mercado Pago",
    suggestLink: "Suggestions on Discord",
    items: [
      {
        q: "Is Hubbert free?",
        a: "Yes, every feature is free. If you like the project you can support it with a donation, but it's completely optional.",
      },
      {
        q: "Do I need to know how to code?",
        a: "No. Everything is set up from the web dashboard with forms and live previews; no commands or code required.",
      },
      {
        q: "What permissions do I need?",
        a: "You need the Manage Server permission on Discord to configure it from the dashboard.",
      },
      {
        q: "What language is Hubbert in?",
        a: "Hubbert is made in Chile and the dashboard is in Spanish, built with Spanish-speaking communities in mind. The messages the bot sends are fully customizable, so you can write them in any language.",
      },
    ],
    contribute: {
      q: "Can I contribute to the project?",
      a: "Of course! You can donate to help keep the servers running, or share your ideas and suggestions on our Discord server. Every contribution helps Hubbert keep growing.",
    },
  },
  cta: {
    title: "Ready to try Hubbert?",
    subtitle: "Connect your account and set up your server in minutes.",
    button: "Connect with Discord",
  },
  footer: { madeIn: "Made with love in Chile", support: "Support server" },
  showcase: {
    hintMobile: "Tap a feature to see how it looks",
    hintDesktop: "Pick a feature to see how it looks",
    tablist: "Hubbert features",
    prev: "Previous feature",
    next: "Next",
    view: "View",
  },
  login: {
    title: "Sign in",
    description: "Sign in to manage the servers where you have permissions.",
    button: "Continue with Discord",
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
