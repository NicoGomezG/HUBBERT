/** URL pública del sitio. Se usa para metadataBase, canonical, sitemap y robots. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hubbert.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Hubbert";

export const SITE_DESCRIPTION =
  "Hubbert es un bot de Discord gratis y hecho en Chile: embeds personalizados, mensajes de bienvenida, cumpleaños automáticos, recordatorios, roles por reacción y tickets, todo desde un panel web.";

/** Servidor de soporte/comunidad de Hubbert. */
export const DISCORD_INVITE_URL = "https://discord.gg/uNkB2Z49EE";

/** Invitación al Discord para dejar sugerencias y aportar al proyecto. */
export const SUGGESTIONS_DISCORD_URL = "https://discord.gg/uzvkTvR2c5";
