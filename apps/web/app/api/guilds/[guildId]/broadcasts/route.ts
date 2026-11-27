import {
  BroadcastValidationError,
  EmbedNotFoundError,
  EmbedValidationError,
  broadcastInputSchema,
  createBroadcast,
} from "@hubbert/modules";
import { translateDiscordError } from "@hubbert/discord";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage, localizeError } from "@/lib/validation-i18n";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    embedNotFound: "Embed no encontrado.",
  },
  en: {
    embedNotFound: "Embed not found.",
  },
});

export async function POST(request: Request, { params }: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = broadcastInputSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", localizeMessage(parsed.error.issues[0]?.message ?? "Datos inválidos.", locale), 400);
  }

  try {
    const broadcast = await createBroadcast(guildId, access.userId, parsed.data);
    return apiSuccess({ id: broadcast.id, total: broadcast.total }, 201);
  } catch (err) {
    if (err instanceof EmbedNotFoundError) return apiError("NOT_FOUND", TEXT[locale].embedNotFound, 404);
    if (err instanceof EmbedValidationError || err instanceof BroadcastValidationError) {
      return apiError("VALIDATION_ERROR", localizeError(err, locale), 400);
    }
    return apiError("DISCORD_API_ERROR", localizeMessage(translateDiscordError(err), locale), 502);
  }
}
