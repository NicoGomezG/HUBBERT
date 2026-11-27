import { translateDiscordError } from "@hubbert/discord";
import {
  ReactionRolePanelNotFoundError,
  ReactionRoleValidationError,
  deleteReactionRolePanel,
  reactionRolePanelInputSchema,
  updateReactionRolePanel,
} from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage, localizeError } from "@/lib/validation-i18n";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    panelNotFound: "Panel no encontrado.",
  },
  en: {
    panelNotFound: "Panel not found.",
  },
});

type Params = { params: Promise<{ guildId: string; panelId: string }> };

export async function PUT(request: Request, { params }: Params) {
  const { guildId, panelId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = reactionRolePanelInputSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", localizeMessage(parsed.error.issues[0]?.message ?? "Datos inválidos.", locale), 400);
  }

  try {
    const panel = await updateReactionRolePanel(guildId, panelId, parsed.data);
    return apiSuccess(panel);
  } catch (err) {
    if (err instanceof ReactionRolePanelNotFoundError) {
      return apiError("NOT_FOUND", TEXT[locale].panelNotFound, 404);
    }
    if (err instanceof ReactionRoleValidationError) {
      return apiError("VALIDATION_ERROR", localizeError(err, locale), 400);
    }
    return apiError("DISCORD_ERROR", localizeMessage(translateDiscordError(err), locale), 502);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const { guildId, panelId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  try {
    await deleteReactionRolePanel(guildId, panelId);
    return apiSuccess({ deleted: true });
  } catch (err) {
    if (err instanceof ReactionRolePanelNotFoundError) {
      return apiError("NOT_FOUND", TEXT[locale].panelNotFound, 404);
    }
    throw err;
  }
}
