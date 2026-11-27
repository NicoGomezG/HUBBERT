import { getGuildSettings } from "@hubbert/modules";
import { fetchGuildCategories, fetchGuildTextChannels } from "@hubbert/discord";
import { SettingsForm } from "@/components/settings/SettingsForm";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const TEXT = translations({
  es: { title: "Configuración", subtitle: "Ajustes generales de este servidor." },
  en: { title: "Settings", subtitle: "General settings for this server." },
});

const COMMON_TIMEZONES = [
  "UTC",
  "America/Santiago",
  "America/Argentina/Buenos_Aires",
  "America/Mexico_City",
  "America/Bogota",
  "America/Lima",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/Madrid",
  "Europe/London",
];

function getTimezones(): string[] {
  const supported =
    typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [];
  const merged = new Set([...COMMON_TIMEZONES, ...supported]);
  return [...merged].sort();
}

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const { guildId } = await params;
  const t = TEXT[await getLocale()];
  const [settings, channels, categories] = await Promise.all([
    getGuildSettings(guildId),
    fetchGuildTextChannels(guildId),
    fetchGuildCategories(guildId),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {t.subtitle}
        </p>
      </div>
      <SettingsForm
        guildId={guildId}
        timezones={getTimezones()}
        channels={channels}
        categories={categories}
        initialTimezone={settings.timezone}
        initialChannelId={settings.defaultChannelId}
        initialTicketCategoryId={settings.ticketCategoryId}
      />
    </div>
  );
}
