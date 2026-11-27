import { buildDiscordEmbed, sendEmbedToChannel, translateDiscordError } from "@hubbert/discord";
import { sendEmbedSchema } from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage } from "@/lib/validation-i18n";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    chooseChannel: "Elige un canal.",
  },
  en: {
    chooseChannel: "Choose a channel.",
  },
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ guildId: string }> }
) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = sendEmbedSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", TEXT[locale].chooseChannel, 400);
  }

  try {
    await sendEmbedToChannel(
      parsed.data.channelId,
      buildDiscordEmbed({
        title: "✅ Hubbert está funcionando",
        description: "Este es un mensaje de prueba enviado desde Configuración.",
        color: 0x146575,
        showTimestamp: true,
      })
    );
    return apiSuccess({ sent: true });
  } catch (err) {
    return apiError("DISCORD_API_ERROR", localizeMessage(translateDiscordError(err), locale), 502);
  }
}
