"use server";

import { revalidatePath } from "next/cache";
import {
  copyBirthdays,
  deleteBirthday,
  getBirthday,
  updateBirthday,
  type CopyBirthdaysSummary,
} from "@hubbert/modules";
import { fetchAllMemberIds, fetchGuildTextChannels } from "@hubbert/discord";
import { getGuildAccess } from "@/lib/guild-access";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const TEXT = translations({
  es: {
    sameServer: "Elige un servidor distinto al actual.",
    noAccess: "No tienes acceso a este servidor.",
    botNotInstalled: "Hubbert no está instalado en el servidor destino.",
    notAdmin: "No tienes permiso de administrador en el servidor destino.",
    channelNotInTarget: "Ese canal no pertenece al servidor destino.",
  },
  en: {
    sameServer: "Choose a server other than the current one.",
    noAccess: "You don't have access to this server.",
    botNotInstalled: "Hubbert isn't installed on the target server.",
    notAdmin: "You don't have admin permission on the target server.",
    channelNotInTarget: "That channel doesn't belong to the target server.",
  },
});

export type CopyBirthdaysResult =
  | { ok: true; summary: CopyBirthdaysSummary }
  | { ok: false; error: string };

export async function copyBirthdaysAction(
  sourceGuildId: string,
  input: { targetGuildId: string; channelId: string | null; onlyMembers: boolean }
): Promise<CopyBirthdaysResult> {
  const t = TEXT[await getLocale()];
  if (input.targetGuildId === sourceGuildId) {
    return { ok: false, error: t.sameServer };
  }

  // Hay que poder administrar los dos: leer en el origen y escribir en el destino.
  const [source, target] = await Promise.all([
    getGuildAccess(sourceGuildId),
    getGuildAccess(input.targetGuildId),
  ]);
  if (!source.ok) return { ok: false, error: t.noAccess };
  if (!target.ok) {
    return {
      ok: false,
      error: target.reason === "bot_not_installed" ? t.botNotInstalled : t.notAdmin,
    };
  }

  if (input.channelId) {
    const channels = await fetchGuildTextChannels(input.targetGuildId);
    if (!channels.some((c) => c.id === input.channelId)) {
      return { ok: false, error: t.channelNotInTarget };
    }
  }

  const summary = await copyBirthdays(sourceGuildId, input.targetGuildId, target.userId, {
    channelId: input.channelId,
    memberIds: input.onlyMembers ? await fetchAllMemberIds(input.targetGuildId) : undefined,
  });
  revalidatePath(`/servers/${input.targetGuildId}/birthdays`);
  return { ok: true, summary };
}

export async function deleteBirthdayAction(guildId: string, birthdayId: string) {
  const access = await getGuildAccess(guildId);
  if (!access.ok) return;

  await deleteBirthday(guildId, birthdayId);
  revalidatePath(`/servers/${guildId}/birthdays`);
}

export async function toggleActiveAction(guildId: string, birthdayId: string) {
  const access = await getGuildAccess(guildId);
  if (!access.ok) return;

  const birthday = await getBirthday(guildId, birthdayId);
  await updateBirthday(guildId, birthdayId, {
    discordUserId: birthday.discordUserId,
    displayName: birthday.displayName,
    day: birthday.day,
    month: birthday.month,
    year: birthday.year,
    channelId: birthday.channelId,
    customMessage: birthday.customMessage,
    imageUrl: birthday.imageUrl,
    color: birthday.color,
    isActive: !birthday.isActive,
  });
  revalidatePath(`/servers/${guildId}/birthdays`);
}
