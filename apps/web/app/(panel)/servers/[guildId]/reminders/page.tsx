import Link from "next/link";
import { daysUntilReminder, listReminders } from "@hubbert/modules";
import { fetchGuildTextChannels } from "@hubbert/discord";
import { deleteReminderAction, toggleActiveAction } from "./actions";
import { ListCard, ListRow } from "@/components/ui/ListRow";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const TEXT = translations({
  es: {
    overdue: "Vencido",
    today: "Hoy",
    tomorrow: "Mañana",
    inDays: (n: number) => `En ${n} días`,
    daysBefore: (n: number) => `${n} día${n === 1 ? "" : "s"} antes`,
    daily: "diario",
    once: "una vez",
    deletedChannel: "canal eliminado",
    defaultChannel: "por defecto",
    title: "Recordatorios",
    subtitle: "Avisos con anticipación configurable para lo que quieras, más allá de los cumpleaños.",
    new: "+ Nuevo recordatorio",
    empty: "Todavía no registraste ningún recordatorio.",
  },
  en: {
    overdue: "Past due",
    today: "Today",
    tomorrow: "Tomorrow",
    inDays: (n: number) => `In ${n} days`,
    daysBefore: (n: number) => `${n} day${n === 1 ? "" : "s"} before`,
    daily: "daily",
    once: "once",
    deletedChannel: "deleted channel",
    defaultChannel: "default",
    title: "Reminders",
    subtitle: "Advance notices with a configurable lead time for anything you want, not just birthdays.",
    new: "+ New reminder",
    empty: "You haven't added any reminders yet.",
  },
});

function relativeLabel(remaining: number, t: (typeof TEXT)["es"]): string {
  if (remaining < 0) return t.overdue;
  if (remaining === 0) return t.today;
  if (remaining === 1) return t.tomorrow;
  return t.inDays(remaining);
}

export default async function RemindersPage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const { guildId } = await params;
  const [reminders, channels, locale] = await Promise.all([
    listReminders(guildId),
    fetchGuildTextChannels(guildId),
    getLocale(),
  ]);
  const t = TEXT[locale];
  const channelName = (id: string | null) =>
    id ? (channels.find((c) => c.id === id)?.name ?? t.deletedChannel) : t.defaultChannel;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.subtitle}</p>
        </div>
        <Link
          href={`/servers/${guildId}/reminders/new`}
          className="rounded-md bg-[#5865F2] px-3 py-2 text-sm font-medium text-white hover:bg-[#4752C4]"
        >
          {t.new}
        </Link>
      </div>

      {reminders.length === 0 && (
        <p className="rounded-md border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          {t.empty}
        </p>
      )}

      {reminders.length > 0 && (
        <ListCard>
          {reminders.map((r) => (
            <ListRow
              key={r.id}
              day={r.targetDate.getUTCDate()}
              month={r.targetDate.getUTCMonth() + 1}
              title={r.title}
              meta={`${relativeLabel(daysUntilReminder(r.targetDate), t)} · ${t.daysBefore(r.daysBefore)}, ${r.repeatMode === "daily" ? t.daily : t.once} · #${channelName(r.channelId)}`}
              isActive={r.isActive}
              toggleAction={toggleActiveAction.bind(null, guildId, r.id)}
              deleteAction={deleteReminderAction.bind(null, guildId, r.id)}
              editHref={`/servers/${guildId}/reminders/${r.id}`}
            />
          ))}
        </ListCard>
      )}
    </div>
  );
}
