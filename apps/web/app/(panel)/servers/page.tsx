import Link from "next/link";
import { prisma } from "@hubbert/db";
import { getCurrentUser } from "@/lib/supabase/server";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { refreshBotPresence } from "./actions";

const TEXT = translations({
  es: {
    title: "Tus servidores",
    subtitle: "Servidores donde tienes permiso de administrador y puedes configurar Hubbert.",
    refresh: "Actualizar estado del bot",
    empty: "No encontramos servidores donde tengas permiso de administrador.",
    installed: "Con Hubbert instalado",
    configure: "Configurar →",
    pending: "Sin Hubbert instalado",
    invite: "Invitar bot",
  },
  en: {
    title: "Your servers",
    subtitle: "Servers where you have administrator permission and can set up Hubbert.",
    refresh: "Refresh bot status",
    empty: "We couldn't find any servers where you have administrator permission.",
    installed: "With Hubbert installed",
    configure: "Configure →",
    pending: "Without Hubbert",
    invite: "Invite bot",
  },
});

// View Channels, Send Messages, Embed Links, Read Message History, Add Reactions,
// Manage Messages, Manage Roles (roles por reacción) y Manage Webhooks (remitente
// personalizado en embeds).
const BOT_INVITE_PERMISSIONS = "805399616";

function botInviteUrl(guildId: string): string {
  const params = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID!,
    permissions: BOT_INVITE_PERMISSIONS,
    scope: "bot",
    guild_id: guildId,
    disable_guild_select: "true",
  });
  return `https://discord.com/oauth2/authorize?${params.toString()}`;
}

export default async function ServersPage() {
  const user = await getCurrentUser();
  const t = TEXT[await getLocale()];

  const discordId = String(
    (user?.user_metadata as Record<string, unknown> | undefined)?.provider_id ?? ""
  );

  const memberships = discordId
    ? await prisma.guildMember.findMany({
        where: { user: { discordId } },
        include: { guild: true },
        orderBy: { guild: { name: "asc" } },
      })
    : [];

  const installedMemberships = memberships.filter(({ guild }) => guild.botInstalledAt);
  const pendingMemberships = memberships.filter(({ guild }) => !guild.botInstalledAt);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t.title}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>
        <form action={refreshBotPresence}>
          <button
            type="submit"
            className="whitespace-nowrap rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {t.refresh}
          </button>
        </form>
      </div>

      {memberships.length === 0 && (
        <p className="rounded-md border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          {t.empty}
        </p>
      )}

      {installedMemberships.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            {t.installed}
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {installedMemberships.map(({ guild }) => (
              <li
                key={guild.id}
                className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900 dark:bg-emerald-950/20"
              >
                <div className="flex items-center gap-3">
                  {guild.iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={guild.iconUrl} alt="" className="h-8 w-8 rounded-full" />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  )}
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {guild.name}
                  </span>
                </div>
                <Link
                  href={`/servers/${guild.id}`}
                  className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:hover:bg-emerald-900"
                >
                  {t.configure}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {pendingMemberships.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            {t.pending}
          </h2>
          <ul className="flex flex-col gap-3">
            {pendingMemberships.map(({ guild }) => (
              <li
                key={guild.id}
                className="flex items-center justify-between rounded-md border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-center gap-3">
                  {guild.iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={guild.iconUrl} alt="" className="h-8 w-8 rounded-full" />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  )}
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {guild.name}
                  </span>
                </div>
                <a
                  href={botInviteUrl(guild.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#5865F2] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#4752C4]"
                >
                  {t.invite}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
