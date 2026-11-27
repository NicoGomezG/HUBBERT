"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { copyBirthdaysAction, type CopyBirthdaysResult } from "@/app/(panel)/servers/[guildId]/birthdays/actions";
import { SettingRow, SettingsCard, Toggle } from "@/components/ui/settings";
import { useLocale } from "@/components/LocaleProvider";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    noBirthdays: "Este servidor no tiene cumpleaños para copiar.",
    noTargets: "No administras otro servidor con Hubbert instalado.",
    targetServer: "Servidor destino",
    chooseServer: "Elegir servidor…",
    channel: "Canal para las felicitaciones",
    defaultChannel: "Usar el canal por defecto del servidor destino",
    onlyMembers: "Solo miembros del servidor destino",
    onlyMembersDescription: "Salta a quienes no están en ese servidor, para no felicitar a alguien que no lo ve.",
    copied: (n: number, target: string | undefined) =>
      n === 1 ? `Se copió 1 cumpleaños a ${target}.` : `Se copiaron ${n} cumpleaños a ${target}.`,
    skippedExisting: (n: number) => `${n} ya existían en el destino.`,
    skippedNotMember: (n: number) => `${n} no son miembros del servidor destino.`,
    viewTarget: (target: string | undefined) => `Ver cumpleaños de ${target} →`,
    copying: "Copiando…",
    copy: "Copiar cumpleaños",
  },
  en: {
    noBirthdays: "This server has no birthdays to copy.",
    noTargets: "You don't manage any other server with Hubbert installed.",
    targetServer: "Target server",
    chooseServer: "Choose a server…",
    channel: "Channel for the greetings",
    defaultChannel: "Use the target server's default channel",
    onlyMembers: "Only members of the target server",
    onlyMembersDescription: "Skips people who aren't in that server, so nobody gets greeted where they can't see it.",
    copied: (n: number, target: string | undefined) =>
      n === 1 ? `Copied 1 birthday to ${target}.` : `Copied ${n} birthdays to ${target}.`,
    skippedExisting: (n: number) => `${n} already existed in the target server.`,
    skippedNotMember: (n: number) => `${n} aren't members of the target server.`,
    viewTarget: (target: string | undefined) => `View ${target}'s birthdays →`,
    copying: "Copying…",
    copy: "Copy birthdays",
  },
});

interface Channel {
  id: string;
  name: string;
}

export function CopyBirthdaysForm({
  guildId,
  birthdayCount,
  targets,
}: {
  guildId: string;
  birthdayCount: number;
  targets: { id: string; name: string }[];
}) {
  const text = TEXT[useLocale()];
  const [targetGuildId, setTargetGuildId] = useState("");
  const [channels, setChannels] = useState<Channel[]>([]);
  const [channelId, setChannelId] = useState("");
  const [onlyMembers, setOnlyMembers] = useState(true);
  const [result, setResult] = useState<CopyBirthdaysResult | null>(null);
  const [pending, startTransition] = useTransition();

  // Los canales son del servidor destino: se recargan al cambiarlo.
  useEffect(() => {
    if (!targetGuildId) return;
    fetch(`/api/guilds/${targetGuildId}/channels`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setChannels(json.data);
      })
      .catch(() => {});
  }, [targetGuildId]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);
    startTransition(async () => {
      setResult(await copyBirthdaysAction(guildId, { targetGuildId, channelId: channelId || null, onlyMembers }));
    });
  }

  if (birthdayCount === 0) {
    return (
      <p className="rounded-md border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        {text.noBirthdays}
      </p>
    );
  }

  if (targets.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        {text.noTargets}
      </p>
    );
  }

  const inputClass =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-[#5865F2] focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const labelClass = "text-xs font-medium text-zinc-600 dark:text-zinc-400";
  const targetName = targets.find((t) => t.id === targetGuildId)?.name;

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className={labelClass}>{text.targetServer}</label>
        <select
          className={inputClass}
          value={targetGuildId}
          onChange={(e) => {
            setTargetGuildId(e.target.value);
            setChannels([]);
            setChannelId("");
            setResult(null);
          }}
          required
        >
          <option value="">{text.chooseServer}</option>
          {targets.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>{text.channel}</label>
        <select
          className={inputClass}
          value={channelId}
          onChange={(e) => setChannelId(e.target.value)}
          disabled={!targetGuildId}
        >
          <option value="">{text.defaultChannel}</option>
          {channels.map((c) => (
            <option key={c.id} value={c.id}>
              #{c.name}
            </option>
          ))}
        </select>
      </div>

      <SettingsCard flush>
        <SettingRow
          title={text.onlyMembers}
          description={text.onlyMembersDescription}
        >
          <Toggle checked={onlyMembers} onChange={setOnlyMembers} label={text.onlyMembers} />
        </SettingRow>
      </SettingsCard>

      {result && !result.ok && <p className="text-sm text-red-600 dark:text-red-400">{result.error}</p>}

      {result?.ok && (
        <div className="flex flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300">
          <p className="font-medium text-emerald-700 dark:text-emerald-400">
            {text.copied(result.summary.copied, targetName)}
          </p>
          {result.summary.skippedExisting > 0 && <p>{text.skippedExisting(result.summary.skippedExisting)}</p>}
          {result.summary.skippedNotMember > 0 && <p>{text.skippedNotMember(result.summary.skippedNotMember)}</p>}
          <Link href={`/servers/${targetGuildId}/birthdays`} className="w-fit text-[#5865F2] hover:underline">
            {text.viewTarget(targetName)}
          </Link>
        </div>
      )}

      <button
        type="submit"
        disabled={pending || !targetGuildId}
        className="w-fit rounded-md bg-[#5865F2] px-4 py-2 text-sm font-medium text-white hover:bg-[#4752C4] disabled:opacity-50"
      >
        {pending ? text.copying : text.copy}
      </button>
    </form>
  );
}
