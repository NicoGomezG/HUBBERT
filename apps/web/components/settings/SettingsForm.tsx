"use client";

import { useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { translations } from "@/lib/i18n";
import { localizeMessage } from "@/lib/validation-i18n";

const TEXT = translations({
  es: {
    saved: "Configuración guardada.",
    testSent: "Enviado — revisa el canal en Discord.",
    timezone: "Zona horaria del servidor",
    timezoneHint: "Se usa para decidir a qué hora local se envían las felicitaciones de cumpleaños.",
    defaultChannel: "Canal por defecto",
    noDefaultChannel: "Sin canal por defecto",
    defaultChannelHint: "Se usa para los cumpleaños que no tengan un canal propio asignado.",
    sending: "Enviando…",
    sendTest: "Enviar mensaje de prueba",
    ticketCategory: "Categoría para tickets",
    noCategory: "Sin categoría",
    ticketCategoryHint: "Los canales privados de los tickets se crean dentro de esta categoría, si eliges una.",
    saving: "Guardando…",
    save: "Guardar",
  },
  en: {
    saved: "Settings saved.",
    testSent: "Sent — check the channel in Discord.",
    timezone: "Server time zone",
    timezoneHint: "Used to decide at what local time birthday greetings are sent.",
    defaultChannel: "Default channel",
    noDefaultChannel: "No default channel",
    defaultChannelHint: "Used for birthdays that don't have their own channel assigned.",
    sending: "Sending…",
    sendTest: "Send test message",
    ticketCategory: "Ticket category",
    noCategory: "No category",
    ticketCategoryHint: "Private ticket channels are created inside this category, if you pick one.",
    saving: "Saving…",
    save: "Save",
  },
});

interface Channel {
  id: string;
  name: string;
}

export function SettingsForm({
  guildId,
  timezones,
  channels,
  categories,
  initialTimezone,
  initialChannelId,
  initialTicketCategoryId,
}: {
  guildId: string;
  timezones: string[];
  channels: Channel[];
  categories: Channel[];
  initialTimezone: string;
  initialChannelId: string | null;
  initialTicketCategoryId: string | null;
}) {
  const locale = useLocale();
  const t = TEXT[locale];
  const [timezone, setTimezone] = useState(initialTimezone);
  const [defaultChannelId, setDefaultChannelId] = useState(initialChannelId ?? "");
  const [ticketCategoryId, setTicketCategoryId] = useState(initialTicketCategoryId ?? "");
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [testMessage, setTestMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const res = await fetch(`/api/guilds/${guildId}/settings`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timezone,
        defaultChannelId: defaultChannelId || null,
        ticketCategoryId: ticketCategoryId || null,
      }),
    });
    const json = await res.json();
    setSaving(false);

    setMessage(
      json.success
        ? { kind: "ok", text: t.saved }
        : { kind: "error", text: localizeMessage(json.error.message, locale) }
    );
  }

  async function handleTest() {
    if (!defaultChannelId) return;
    setTesting(true);
    setTestMessage(null);

    const res = await fetch(`/api/guilds/${guildId}/settings/test`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channelId: defaultChannelId }),
    });
    const json = await res.json();
    setTesting(false);

    setTestMessage(
      json.success
        ? { kind: "ok", text: t.testSent }
        : { kind: "error", text: localizeMessage(json.error.message, locale) }
    );
  }

  const inputClass =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-[#5865F2] focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const labelClass = "text-xs font-medium text-zinc-600 dark:text-zinc-400";

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className={labelClass}>{t.timezone}</label>
        <select className={inputClass} value={timezone} onChange={(e) => setTimezone(e.target.value)}>
          {timezones.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t.timezoneHint}
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>{t.defaultChannel}</label>
        <select
          className={inputClass}
          value={defaultChannelId}
          onChange={(e) => setDefaultChannelId(e.target.value)}
        >
          <option value="">{t.noDefaultChannel}</option>
          {channels.map((c) => (
            <option key={c.id} value={c.id}>
              #{c.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t.defaultChannelHint}
        </p>
        <button
          type="button"
          onClick={handleTest}
          disabled={!defaultChannelId || testing}
          className="w-fit rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          {testing ? t.sending : t.sendTest}
        </button>
        {testMessage && (
          <p
            className={`text-xs ${
              testMessage.kind === "ok" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
            }`}
          >
            {testMessage.text}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>{t.ticketCategory}</label>
        <select
          className={inputClass}
          value={ticketCategoryId}
          onChange={(e) => setTicketCategoryId(e.target.value)}
        >
          <option value="">{t.noCategory}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t.ticketCategoryHint}
        </p>
      </div>

      {message && (
        <p
          className={`text-sm ${
            message.kind === "ok" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
          }`}
        >
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-fit rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        {saving ? t.saving : t.save}
      </button>
    </form>
  );
}
