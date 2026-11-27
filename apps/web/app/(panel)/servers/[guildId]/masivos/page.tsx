import Link from "next/link";
import { ACTIVE_BROADCAST_STATUSES, listBroadcasts } from "@hubbert/modules";
import { AutoRefresh } from "@/components/broadcasts/AutoRefresh";
import { cancelBroadcastAction } from "./actions";
import { getLocale } from "@/lib/locale";
import { INTL_LOCALE, translations } from "@/lib/i18n";

const STATUS_CLASSES: Record<string, string> = {
  pending: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300",
  sending: "bg-accent/10 text-accent",
  done: "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  cancelled: "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400",
};

const TEXT = translations({
  es: {
    status: { pending: "En cola", sending: "Enviando", done: "Terminado", cancelled: "Cancelado" } as Record<string, string>,
    title: "Mensajes masivos",
    subtitle:
      "Manda un embed por mensaje directo a todos los miembros con un rol. Los mensajes salen de a uno, con pausas, para que Discord no marque al bot como spam.",
    new: "+ Nuevo envío",
    empty: "Todavía no hiciste ningún envío masivo.",
    colEmbed: "Embed",
    colRoles: "Roles",
    colProgress: "Progreso",
    colStatus: "Estado",
    colCreated: "Creado",
    colActions: "Acciones",
    delivered: (sent: number, total: number) => `${sent}/${total} entregados`,
    closed: (n: number) => ` · ${n} con DMs cerrados`,
    failed: (n: number) => ` · ${n} con error`,
    cancel: "Cancelar",
  },
  en: {
    status: { pending: "Queued", sending: "Sending", done: "Done", cancelled: "Cancelled" },
    title: "Mass messages",
    subtitle:
      "Send an embed by direct message to every member with a role. Messages go out one at a time, with pauses, so Discord doesn't flag the bot as spam.",
    new: "+ New broadcast",
    empty: "You haven't sent any broadcasts yet.",
    colEmbed: "Embed",
    colRoles: "Roles",
    colProgress: "Progress",
    colStatus: "Status",
    colCreated: "Created",
    colActions: "Actions",
    delivered: (sent: number, total: number) => `${sent}/${total} delivered`,
    closed: (n: number) => ` · ${n} with DMs closed`,
    failed: (n: number) => ` · ${n} failed`,
    cancel: "Cancel",
  },
});

export default async function BroadcastsPage({ params }: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await params;
  const broadcasts = await listBroadcasts(guildId);
  const anyActive = broadcasts.some((b) => ACTIVE_BROADCAST_STATUSES.includes(b.status));
  const locale = await getLocale();
  const t = TEXT[locale];

  return (
    <div className="flex flex-col gap-4">
      <AutoRefresh active={anyActive} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>
        <Link
          href={`/servers/${guildId}/masivos/new`}
          className="shrink-0 rounded-md bg-[#5865F2] px-3 py-2 text-sm font-medium text-white hover:bg-[#4752C4]"
        >
          {t.new}
        </Link>
      </div>

      {broadcasts.length === 0 && (
        <p className="rounded-md border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          {t.empty}
        </p>
      )}

      {broadcasts.length > 0 && (
        <div className="overflow-x-auto rounded-md border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 text-left text-xs text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-2 font-medium">{t.colEmbed}</th>
                <th className="px-4 py-2 font-medium">{t.colRoles}</th>
                <th className="px-4 py-2 font-medium">{t.colProgress}</th>
                <th className="px-4 py-2 font-medium">{t.colStatus}</th>
                <th className="px-4 py-2 font-medium">{t.colCreated}</th>
                <th className="px-4 py-2 font-medium">{t.colActions}</th>
              </tr>
            </thead>
            <tbody>
              {broadcasts.map((b) => {
                const done = b.counts.sent + b.counts.closed + b.counts.failed;
                const statusKey = b.status in STATUS_CLASSES ? b.status : "pending";
                const status = { label: t.status[statusKey], className: STATUS_CLASSES[statusKey] };
                const active = ACTIVE_BROADCAST_STATUSES.includes(b.status);
                return (
                  <tr key={b.id} className="border-t border-zinc-200 dark:border-zinc-800">
                    <td className="px-4 py-2 text-zinc-900 dark:text-zinc-50">{b.embedName}</td>
                    <td className="px-4 py-2 text-zinc-600 dark:text-zinc-300">
                      {b.roleNames.map((n) => `@${n}`).join(", ")}
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex min-w-40 flex-col gap-1">
                        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                          <div
                            className="h-full rounded-full bg-accent transition-all"
                            style={{ width: `${b.total ? (done / b.total) * 100 : 0}%` }}
                          />
                        </div>
                        <p className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                          {t.delivered(b.counts.sent, b.total)}
                          {b.counts.closed > 0 && t.closed(b.counts.closed)}
                          {b.counts.failed > 0 && t.failed(b.counts.failed)}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      <span className={`rounded-full px-2 py-px text-[11px] font-medium ${status.className}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-zinc-600 dark:text-zinc-300">
                      {b.createdAt.toLocaleDateString(INTL_LOCALE[locale])}
                    </td>
                    <td className="px-4 py-2">
                      {active && (
                        <form action={cancelBroadcastAction.bind(null, guildId, b.id)}>
                          <button type="submit" className="text-xs text-red-600 hover:underline dark:text-red-400">
                            {t.cancel}
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
